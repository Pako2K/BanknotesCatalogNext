from typing import Literal

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_env: Literal["dev", "prod"] = "dev"
    database_url: str
    internal_api_key: str

    db_pool_min_size: int = 2
    db_pool_max_size: int = 10

    cache_ttl_lookup: int = 86400      # 24 hours
    cache_ttl_catalog: int = 3600      # 1 hour
    cache_ttl_collection: int = 300    # 5 minutes

    @field_validator("database_url")
    @classmethod
    def forbid_migrator_role(cls, value: str) -> str:
        """Prevent the runtime API from connecting with schema migration privileges."""
        if "migrator" in value.lower():
            raise ValueError(
                "DATABASE_URL must use 'banknotes_dev_app' or 'banknotes_prod_app', "
                "never a migrator role."
            )
        return value


settings = Settings()
