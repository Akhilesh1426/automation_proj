from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator
from typing import Optional, List

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True
    )
    
    # DB configuration
    DATABASE_URL: str = "postgresql://postgres:postgres@db:5432/automation_agency"
    
    # Mail configuration
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USERNAME: str = ""
    SMTP_PASSWORD: str = ""
    FROM_EMAIL: str = "no-reply@agency.com"
    ADMIN_EMAIL: str = "admin@agency.com"
    
    # Security/CORS
    SECRET_KEY: str = "supersecretkeychangeinproduction12345678"
    FRONTEND_URL: str = "http://localhost:5173"
    
    # In case multiple CORS origins are needed:
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Optional[str]) -> List[str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",")]
        return v or ["http://localhost:5173"]

settings = Settings()
