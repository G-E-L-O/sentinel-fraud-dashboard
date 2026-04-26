from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.endpoints import users, alerts, transactions, graph, config
from app.db.session import engine
from app.models.models import Base

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"/openapi.json"
)

# Configurar CORS (Habilitado para desarrollo con origen específico)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Sentinel Fraud Detection API is running", "status": "online"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Registro de Routers
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(alerts.router, prefix="/alerts", tags=["alerts"])
app.include_router(transactions.router, prefix="/transactions", tags=["transactions"])
app.include_router(graph.router, prefix="/graph", tags=["graph"])
app.include_router(config.router, prefix="/config", tags=["config"])
