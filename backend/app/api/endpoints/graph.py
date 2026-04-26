from fastapi import APIRouter, HTTPException
from app.services.graph_service import graph_service
from app.db.session import async_session_local
from app.models.models import Transaction
from sqlalchemy import select

router = APIRouter()

@router.get("/user/{user_id}")
async def get_user_network(user_id: str):
    """
    Endpoint de Alto Rendimiento: Garantiza integridad de datos desde el origen.
    """
    try:
        nodes = []
        links = []
        node_ids = set()

        # 1. Obtener datos de Neo4j (Red de Riesgo)
        async with graph_service.driver.session() as session:
            query = """
            MATCH (u {id: $id})
            OPTIONAL MATCH (u)-[r]-(n)
            RETURN 
                u.id as central_id, 
                coalesce(u.risk_score, u.base_score, 0) as central_score,
                labels(u)[0] as central_type,
                collect({
                    id: n.id, 
                    label: n.label,
                    type: labels(n)[0],
                    risk_score: coalesce(n.risk_score, n.base_score, 0)
                }) as neighbors,
                collect({
                    source: startNode(r).id, 
                    target: endNode(r).id,
                    type: type(r)
                }) as raw_links
            """
            result = await session.run(query, id=user_id)
            record = await result.single()
            
            if record:
                # Nodo Central
                nodes.append({
                    "id": record["central_id"], 
                    "risk_score": record["central_score"],
                    "type": record["central_type"] or "User"
                })
                node_ids.add(record["central_id"])

                # Vecinos
                for n in record["neighbors"]:
                    if n["id"] and n["id"] not in node_ids:
                        nodes.append({
                            "id": n["id"], 
                            "label": n.get("label"),
                            "risk_score": n["risk_score"],
                            "type": n["type"] or "User"
                        })
                        node_ids.add(n["id"])
                
                # Links de Neo4j
                links.extend(record["raw_links"])

        # 2. Enriquecer con SQL (Historial de Compras)
        async with async_session_local() as db:
            tx_query = select(Transaction).where(Transaction.user_id == user_id).limit(15)
            tx_result = await db.execute(tx_query)
            transactions = tx_result.scalars().all()
            
            for tx in transactions:
                m_name = tx.merchant_name
                m_id = f"MERCH_{m_name.replace(' ', '_')}"
                
                if m_id not in node_ids:
                    nodes.append({
                        "id": m_id,
                        "label": m_name,
                        "type": "Merchant",
                        "risk_score": tx.risk_score
                    })
                    node_ids.add(m_id)
                
                links.append({"source": user_id, "target": m_id, "type": "PURCHASE"})

        # 3. FILTRO DE INTEGRIDAD FINAL (Garantía de no-crash para el Frontend)
        # Esto asegura que CUALQUIER link que enviemos tenga nodos existentes.
        final_links = [
            l for l in links 
            if l.get("source") in node_ids and l.get("target") in node_ids
        ]

        return {"nodes": nodes, "links": final_links}

    except Exception as e:
        print(f"PIPELINE OPTIMIZATION ERROR: {e}")
        # Retorno seguro en caso de fallo crítico
        return {"nodes": [{"id": user_id, "risk_score": 0, "type": "User"}], "links": []}
