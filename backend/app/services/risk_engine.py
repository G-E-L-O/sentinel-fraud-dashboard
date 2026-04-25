import asyncio
from sqlalchemy.future import select
from app.db.session import async_session_local
from app.models.models import User, Alert
from app.services.graph_service import graph_service
from app.core.config import settings

class RiskEngine:
    def __init__(self, alpha: float = settings.PROPAGATION_ALPHA, iterations: int = settings.MAX_ITERATIONS):
        self.alpha = alpha
        self.iterations = iterations

    async def propagate_risk(self):
        """
        Ejecuta el algoritmo de propagación de riesgo en todo el grafo.
        """
        async with async_session_local() as db:
            # 1. Obtener todos los usuarios de la DB relacional
            result = await db.execute(select(User))
            users = result.scalars().all()
            
            # Mapeo id -> score actual
            scores = {u.id: u.risk_score for u in users}
            base_scores = {u.id: u.risk_score for u in users} # Usamos el score actual como base inicial

            for i in range(self.iterations):
                new_scores = {}
                for user_id in scores:
                    # 2. Obtener vecinos desde Neo4j
                    neighbors = await graph_service.get_neighbors(user_id)
                    
                    # 3. Calcular promedio de riesgo de vecinos (filtrando valores nulos por seguridad)
                    neighbor_scores = [n['risk_score'] for n in neighbors if n['risk_score'] is not None]
                    
                    if not neighbor_scores:
                        new_scores[user_id] = scores[user_id]
                        continue

                    avg_neighbor_risk = sum(neighbor_scores) / len(neighbor_scores)

                    # 4. Aplicar fórmula: risk = base + alpha * avg_neighbor_risk
                    # Normalizamos para que no exceda 1.0 fácilmente
                    propagated_score = base_scores[user_id] + self.alpha * avg_neighbor_risk
                    new_scores[user_id] = min(1.0, propagated_score)
                
                scores = new_scores

            # 5. Actualizar en la DB relacional y generar alertas
            for user_id, final_score in scores.items():
                user_obj = next(u for u in users if u.id == user_id)
                user_obj.risk_score = final_score
                
                # Determinar nivel
                if final_score >= settings.ALERT_THRESHOLD:
                    user_obj.risk_level = "High"
                    # Crear alerta si no existe o si el riesgo subió significativamente
                    new_alert = Alert(
                        user_id=user_id,
                        risk_score=final_score,
                        risk_level="High",
                        reason=f"High risk propagated from network connections. connections: {len(neighbors)}"
                    )
                    db.add(new_alert)
                elif final_score >= 0.4:
                    user_obj.risk_level = "Medium"
                else:
                    user_obj.risk_level = "Low"

            await db.commit()
            return {"status": "success", "iterations": self.iterations}

risk_engine = RiskEngine()
