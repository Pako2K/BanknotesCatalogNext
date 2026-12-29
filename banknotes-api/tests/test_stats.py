import pytest
from httpx import AsyncClient

from src.cache import cache
from src.routers.stats import CATALOG_STATS_CACHE_KEY

STATS_PATH = "/banknotes-catalog/api/v1/stats/catalog"

@pytest.mark.asyncio
async def test_get_catalog_stats_unauthorized(client: AsyncClient) -> None:
    response = await client.get(STATS_PATH, headers={"X-API-Key": "wrong-key"})
    assert response.status_code == 403

@pytest.mark.asyncio
async def test_get_catalog_stats_returns_counts_and_caches(client: AsyncClient) -> None:
    assert cache.get("catalog", CATALOG_STATS_CACHE_KEY) is None

    response = await client.get(STATS_PATH)
    assert response.status_code == 200

    body = response.json()
    count_keys = {
        "total_geographic_entities",
        "total_currencies",
        "total_series",
        "total_denominations",
        "total_types",
        "total_variants",
        "total_issue_years",
        "oldest_issue_year",
    }
    assert (count_keys | {"oldest_issue_year"}).issubset(body.keys())

    for key in count_keys:
        assert isinstance(body[key], int)
        assert body[key] >= 0

    assert body["total_denominations"] <= body["total_types"]
    assert body["total_issue_years"] <= body["total_variants"]

    if body["total_variants"] == 0:
        assert body["oldest_issue_year"] is None
    else:
        assert isinstance(body["oldest_issue_year"], int)

    cached = cache.get("catalog", CATALOG_STATS_CACHE_KEY)
    assert cached is not None
    assert cached.total_issue_years == body["total_issue_years"]
