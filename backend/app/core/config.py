
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import URL


class Settings(BaseSettings):
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432
    DB_NAME: str = "cloudscale"
    DB_USER: str = "cloudscale_app"
    DB_PASSWORD: str

    CORS_ORIGINS: str = (
        "http://localhost:5173,http://localhost:8080"
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        enable_decoding=False,
    )

    @property
    def cors_origins(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.CORS_ORIGINS.split(",")
            if origin.strip()
        ]

    @property
    def database_url(self):
        return URL.create(
            drivername="postgresql+psycopg",
            username=self.DB_USER,
            password=str(self.DB_PASSWORD),
            host=self.DB_HOST,
            port=self.DB_PORT,
            database=self.DB_NAME,
        )


settings = Settings()
