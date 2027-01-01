import pytest
from httpx import ASGITransport, AsyncClient

from src import database


@pytest.mark.asyncio
async def test_health_check_reports_initialized_database_as_connected(
    client: AsyncClient,
) -> None:
    response = await client.get("/banknotes-catalog/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "connected"}


@pytest.mark.asyncio
async def test_health_check_reports_uninitialized_database(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(database, "pool", None)

    from src.main import app

    transport = ASGITransport(app=app)
    async with AsyncClient(
        transport=transport,
        base_url="http://testserver",
    ) as ac:
        response = await ac.get("/banknotes-catalog/health")

    assert response.status_code == 503
    assert response.json() == {"status": "degraded", "database": "uninitialized"}
