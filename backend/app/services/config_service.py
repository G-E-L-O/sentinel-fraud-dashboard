from app.schemas.schemas import AIConfig, AIConfigUpdate

class ConfigService:
    def __init__(self):
        # In a production app, this would be loaded from a DB or Redis
        self._ai_config = AIConfig()

    async def get_ai_config(self) -> AIConfig:
        return self._ai_config

    async def update_ai_config(self, update: AIConfigUpdate) -> AIConfig:
        update_data = update.model_dump(exclude_unset=True)
        current_data = self._ai_config.model_dump()
        current_data.update(update_data)
        self._ai_config = AIConfig(**current_data)
        return self._ai_config

config_service = ConfigService()
