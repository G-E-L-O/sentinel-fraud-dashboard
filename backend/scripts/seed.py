import asyncio
import random
import uuid
from datetime import datetime, timedelta
from app.db.session import async_session_local, engine, Base
from app.models.models import User, Transaction, Alert
from app.services.graph_service import graph_service

async def init_db():
    print("Emptying databases (Postgres & Neo4j)...")
    # Postgres
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    
    # Neo4j
    await graph_service.clear_full_graph()

async def seed_data():
    print("Starting clean data seeding...")
    await init_db()
    
    async with async_session_local() as db:
        # 1. Conjunto de Usuarios Reales
        names = [
            "Juan Perez", "Maria Garcia", "Carlos Rodriguez", "Ana Martinez", 
            "Luis Hernandez", "Sofia Lopez", "Diego Sanchez", "Laura Perez",
            "John Doe", "Jane Smith", "Alice Wilson", "Bob Brown",
            "Sindicato de Fraude X", "Mula de Dinero 1", "Mula de Dinero 2"
        ]
        
        db_users = []
        for i, name in enumerate(names):
            user_id = f"U-{100+i}"
            # El Sindicato y sus mulas tienen score base alto
            base_score = 1.0 if "Sindicato" in name or "Mula" in name else 0.05
            
            user = User(
                id=user_id,
                name=name,
                email=f"user{i}@sentinel.com",
                risk_score=base_score,
                risk_level="High" if base_score > 0.8 else "Low"
            )
            db_users.append(user)
            db.add(user)
            # Neo4j
            await graph_service.create_user(user_id, base_score)
        
        await db.commit()

        # 2. CREANDO ESTRUCTURA DE FRAUDE (El "Cerebro" de la investigación)
        sindicato = db_users[12] # Sindicato X (U-112)
        mula1 = db_users[13]     # Mula 1 (U-113)
        mula2 = db_users[14]     # Mula 2 (U-114)
        
        # El Sindicato envía dinero a mulas (Lavado detectado)
        fraud_links = [(sindicato, mula1), (mula1, mula2), (mula2, sindicato)]
        for f, t in fraud_links:
            await graph_service.create_transfer(f.id, t.id, 10000.0)
            db.add(Transaction(
                id=str(uuid.uuid4()), user_id=f.id, merchant_name="Overseas Shell Corp",
                location="Cayman Islands", amount=10000.0, status="FLAGGED", risk_score=0.9,
                timestamp=datetime.now() - timedelta(hours=2)
            ))
            # Crear alerta inicial para el sindicato
            if f.id == sindicato.id:
                db.add(Alert(
                    user_id=f.id, risk_score=1.0, risk_level="High", 
                    reason="Connected to known fraud ring (Stage 0)", status="FLAGGED"
                ))

        # 3. CONEXIÓN AL MUNDO REAL (Propagación)
        # Juan Perez (U-100) es inocente pero envió dinero a Mula 1 por accidente/engaño
        inocente = db_users[0]
        await graph_service.create_transfer(inocente.id, mula1.id, 500.0)
        db.add(Transaction(
            id=str(uuid.uuid4()), user_id=inocente.id, merchant_name="P2P Transfer",
            location="Mexico City", amount=500.0, status="APPROVED", risk_score=0.2,
            timestamp=datetime.now() - timedelta(minutes=45)
        ))

        # 4. Usuarios Normales
        for _ in range(20):
            u1 = random.choice(db_users[:12])
            u2 = random.choice(db_users[:12])
            if u1 != u2:
                await graph_service.create_transfer(u1.id, u2.id, random.uniform(10, 100))

        await db.commit()
    print("Clean Seeding Completed Sucessfully.")

async def main():
    await seed_data()
    await graph_service.close()

if __name__ == "__main__":
    asyncio.run(main())
