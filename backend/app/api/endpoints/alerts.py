from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
from sqlalchemy.orm import selectinload
from typing import List
from app.db.session import get_db
from app.models.models import Alert as AlertModel, User as UserModel
from app.schemas.schemas import Alert as AlertSchema, DashboardStats
from app.services.risk_engine import risk_engine

router = APIRouter()

@router.post("/run_propagation")
async def run_risk_propagation():
    """
    Ejecuta el motor de riesgo para procesar las conexiones de grafos
    y actualizar los puntajes en PostgreSQL.
    """
    result = await risk_engine.propagate_risk()
    return result

@router.get("/", response_model=List[AlertSchema])
async def read_alerts(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    # Incluimos el usuario relacionado para el dashboard usando selectinload
    result = await db.execute(
        select(AlertModel).options(selectinload(AlertModel.user)).offset(skip).limit(limit)
    )
    alerts = result.scalars().all()
    return alerts

@router.get("/stats", response_model=DashboardStats)
async def get_stats(db: AsyncSession = Depends(get_db)):
    # Total de alertas
    total_result = await db.execute(select(func.count(AlertModel.id)))
    total_alerts = total_result.scalar() or 0

    # Alertas de riesgo alto
    high_result = await db.execute(
        select(func.count(AlertModel.id)).filter(AlertModel.risk_level == "High")
    )
    high_risk_alerts = high_result.scalar() or 0

    # Under review (simulado por ahora con Approved/Flagged logic)
    under_review_result = await db.execute(
        select(func.count(AlertModel.id)).filter(AlertModel.status == "UNDER_REVIEW")
    )
    under_review = under_review_result.scalar() or 0

    # Promedio de riesgo
    avg_result = await db.execute(select(func.avg(UserModel.risk_score)))
    avg_risk_score = avg_result.scalar() or 0.0

    return DashboardStats(
        total_alerts=total_alerts,
        high_risk_alerts=high_risk_alerts,
        under_review=under_review,
        avg_risk_score=round(float(avg_risk_score) * 100, 2),
        risk_distribution={
            "High": high_risk_alerts,
            "Medium": 0, # TODO: Implement grouped count
            "Low": 0
        }
    )
