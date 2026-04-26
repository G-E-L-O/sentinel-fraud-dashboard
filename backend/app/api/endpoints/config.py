from fastapi import APIRouter, HTTPException
from app.schemas.schemas import AIConfig, AIConfigUpdate
from app.services.config_service import config_service

router = APIRouter()

@router.get("/ai", response_model=AIConfig)
async def get_ai_config():
    """
    Obtiene la configuración actual de la IA y el motor de riesgo.
    """
    return await config_service.get_ai_config()

@router.post("/ai", response_model=AIConfig)
async def update_ai_config(config_update: AIConfigUpdate):
    """
    Actualiza los parámetros de calibración de la IA.
    """
    try:
        updated_config = await config_service.update_ai_config(config_update)
        return updated_config
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
