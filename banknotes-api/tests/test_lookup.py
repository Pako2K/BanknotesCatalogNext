import pytest
from httpx import AsyncClient

from src.cache import cache
from src.routers.lookup import CONTINENTS_CACHE_KEY


@pytest.mark.asyncio
async def test_get_continents_unauthorized(client: AsyncClient) -> None:
    response = await client.get("/banknotes-catalog/api/v1/continents", headers={"X-API-Key": "wrong-key"})
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_get_continents_returns_ordered_list_and_caches(client: AsyncClient) -> None:
    assert cache.get("lookup", CONTINENTS_CACHE_KEY) is None

    response = await client.get("/banknotes-catalog/api/v1/continents")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

    # Verify schema fields and sort_order ascending
    sort_orders = [item["sort_order"] for item in data]
    assert sort_orders == sorted(sort_orders)
    assert {"id", "code", "display_name", "sort_order"} <= set(data[0].keys())

    # Verify response was populated into the in-memory lookup cache
    cached = cache.get("lookup", CONTINENTS_CACHE_KEY)
    assert cached is not None
    assert len(cached) == len(data)
