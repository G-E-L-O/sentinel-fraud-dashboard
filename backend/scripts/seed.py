import asyncio
import random
import uuid
from datetime import datetime, timedelta
from app.db.session import async_session_local, engine, Base
from app.models.models import User, Transaction, Alert
from app.services.graph_service import graph_service

async def init_db():
    print("🧹 Cleaning for Final Production State...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    await graph_service.clear_full_graph()

async def seed_data():
    print("🚀 Seeding VARIATED and REALISTIC data...")
    await init_db()
    
    async with async_session_local() as db:
        # 1. USUARIOS
        fraud_nodes = [
            {"id": "MASTER_RING", "name": "Operaciones Cayman-Crypto", "score": 0.99},
            {"id": "MULA_ALPHA", "name": "Mula Principal A", "score": 0.85},
            {"id": "MULA_FAST", "name": "Recaudador Veloz", "score": 0.92},
        ]
        
        user_pool = []
        for fn in fraud_nodes:
            u = User(id=fn["id"], name=fn["name"], email=f"{fn['id'].lower()}@shadow.io", risk_score=fn["score"], risk_level="High")
            db.add(u)
            await graph_service.create_user(fn["id"], fn["score"])
            user_pool.append(fn["id"])
            
            # CREAR ALERTA REAL (Para que los contadores no estén en 0)
            db.add(Alert(
                user_id=fn["id"], 
                risk_score=fn["score"], 
                risk_level="High", 
                reason="Detección automática de red criminal.", 
                status="FLAGGED"
            ))

        for i in range(100):
            uid = f"USER_{100 + i}"
            u = User(id=uid, name=f"Cliente Sentinel {i}", email=f"user{i}@bank.pe", risk_score=random.uniform(0.01, 0.1), risk_level="Low")
            db.add(u)
            await graph_service.create_user(uid, u.risk_score)
            user_pool.append(uid)

        await db.commit()

        # 2. DISPOSITIVOS Y EXCHANGES (Grafo Forense)
        async with graph_service.driver.session() as session:
            await session.run("MERGE (d:Device {id: 'DEV_TOR', label: 'TOR Node Berlin', type: 'Device'})")
            await session.run("MERGE (e:Exchange {id: 'EXCH_BIN', label: 'Binance', type: 'Exchange'})")
            await session.run("MATCH (a:User {id: 'MASTER_RING'}), (b:Device {id: 'DEV_TOR'}) MERGE (a)-[:USED_BY]->(b)")
            await session.run("MATCH (a:User {id: 'MASTER_RING'}), (b:Exchange {id: 'EXCH_BIN'}) MERGE (a)-[:SENT_TO]->(b)")

        # 3. TRANSACCIONES VARIADAS
        print("💳 Generating variated transactions...")
        merchants = ["Amazon", "Uber", "Starbucks", "Netflix", "Spotify", "Zara", "Apple", "Steam"]
        
        # Transacciones de RIESGO (Montos altos y variados)
        for _ in range(15):
            u_id = random.choice(["MASTER_RING", "MULA_ALPHA", "MULA_FAST"])
            amt = random.uniform(2000, 15000)
            db.add(Transaction(
                id=str(uuid.uuid4()),
                user_id=u_id,
                merchant_name="Transferencia Cripto / Mula",
                location="API Cloud",
                amount=round(amt, 2),
                status="FLAGGED",
                risk_score=random.uniform(0.85, 0.99),
                timestamp=datetime.now() - timedelta(minutes=random.randint(1, 60))
            ))
            # Conexión en Neo4j
            await graph_service.create_transfer(u_id, "MASTER_RING" if u_id != "MASTER_RING" else "MULA_FAST", amt)

        # Transacciones NORMALES (80% del volumen)
        for i in range(200):
            u_id = f"USER_{100 + random.randint(0, 99)}"
            amt = random.uniform(10, 800)
            db.add(Transaction(
                id=str(uuid.uuid4()),
                user_id=u_id,
                merchant_name=random.choice(merchants),
                location="Lima, PE",
                amount=round(amt, 2),
                status="APPROVED",
                risk_score=random.uniform(0, 0.1),
                timestamp=datetime.now() - timedelta(hours=random.randint(1, 72))
            ))

        await db.commit()
    print("✅ FINAL SEED COMPLETED SUCCESSFULLY.")

async def main():
    await seed_data()
    await graph_service.close()

if __name__ == "__main__":
    asyncio.run(main())
