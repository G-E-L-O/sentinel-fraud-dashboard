from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List, Optional
from app.db.session import get_db
from app.models.models import Transaction as TransactionModel
from app.schemas.schemas import Transaction as TransactionSchema

router = APIRouter()

@router.get("/", response_model=List[TransactionSchema])
async def read_transactions(
    user_id: Optional[str] = None, 
    skip: int = 0, 
    limit: int = 100, 
    db: AsyncSession = Depends(get_db)
):
    query = select(TransactionModel)
    if user_id:
        query = query.filter(TransactionModel.user_id == user_id)
    
    result = await db.execute(query.offset(skip).limit(limit))
    transactions = result.scalars().all()
    return transactions
