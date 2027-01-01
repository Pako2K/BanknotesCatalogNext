import secrets

from fastapi import HTTPException, Security, status
from fastapi.security import APIKeyHeader

from src.config import settings

api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)


async def verify_internal_api_key(api_key: str | None = Security(api_key_header)) -> str:
    """Validate that the caller is an authorized backend service."""
    if not api_key or not secrets.compare_digest(api_key, settings.internal_api_key):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid or missing internal API key.",
        )
    return api_key
