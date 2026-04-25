from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from app.db.session import get_db
from app.models.models import User as UserModel
from app.schemas.schemas import User as UserSchema
from app.services.graph_service import graph_service

router = APIRouter()

@router.get("/", response_model=List[UserSchema])
async def read_users(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UserModel).offset(skip).limit(limit))
    users = result.scalars().all()
    return users

@router.get("/{user_id}", response_model=UserSchema)
async def read_user(user_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UserModel).filter(UserModel.id == user_id))
    user = result.scalar_one_or_none()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user
@router.get("/{user_id}/subgraph")
async def get_user_subgraph(user_id: str):
    """
    Obtiene el subgrafo de conexiones para un usuario específico desde Neo4j.
    """
    subgraph = await graph_service.get_subgraph(user_id)
    return subgraph
