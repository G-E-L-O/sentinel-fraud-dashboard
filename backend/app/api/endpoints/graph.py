from fastapi import APIRouter, HTTPException
from app.services.graph_service import graph_service

router = APIRouter()

@router.get("/user/{user_id}")
async def get_user_network(user_id: str):
    """
    Obtiene la red de conexiones (subgrafo) para un usuario específico,
    formateada para ser consumida directamente por librerías de fuerza (D3, React Force Graph).
    """
    try:
        network = await graph_service.get_network_for_d3(user_id)
        if not network["nodes"]:
            # Si el nodo no existe en el grafo, devolvemos un conjunto vacío
            return {"nodes": [], "links": []}
        return network
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Graph Error: {str(e)}")
