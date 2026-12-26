import asyncio
import sys
from collections.abc import AsyncGenerator

import pytest
from httpx import ASGITransport, AsyncClient

from src.cache import cache
from src.config import settings
from src.database import close_db_pool, init_db_pool
from src.main import app


if sys.platform == "win32":
    def pytest_asyncio_loop_factories():
        return {"selector": asyncio.SelectorEventLoop}


@pytest.fixture(autouse=True)
def clear_caches() -> None:
    """Ensure every test starts with empty in-memory caches."""
    cache.clear_namespace("lookup")
    cache.clear_namespace("catalog")
    cache.clear_namespace("collection")


@pytest.fixture
async def client() -> AsyncGenerator[AsyncClient, None]:
    await init_db_pool()
    transport = ASGITransport(app=app)
    async with AsyncClient(
        transport=transport,
        base_url="http://testserver",
        headers={"X-API-Key": settings.internal_api_key},
    ) as ac:
        yield ac
    await close_db_pool()
