from pydantic_settings import BaseSettings
from typing import Optional
from datetime import timedelta


class Settings(BaseSettings):
    database_url: str
    better_auth_secret: str
    access_token_expire_minutes: int = 30

    class Config:
        env_file = ".env"


settings = Settings()