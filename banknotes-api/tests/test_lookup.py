from unittest.mock import AsyncMock

import pytest
from httpx import AsyncClient

from src.cache import cache
from src.repositories import lookup as lookup_repo
from src.routers.lookup import CONTINENTS_CACHE_KEY

BASE_PREFIX = "/banknotes-catalog/api/v1"

DESCRIBED_LOOKUP_ENDPOINTS = [
    ("geographic-entity-types", "geographic_entity_types:all"),
    ("geographic-entity-relation-types", "geographic_entity_relation_types:all"),
    ("currency-geography-relation-types", "currency_geography_relation_types:all"),
    ("banknote-security-feature-types", "banknote_security_feature_types:all"),
    ("banknote-variant-code-types", "banknote_variant_code_types:all"),
    ("banknote-variant-classification-types", "banknote_variant_classification_types:all"),
    ("banknote-instrument-types", "banknote_instrument_types:all"),
    ("banknote-composition-types", "banknote_composition_types:all"),
]


@pytest.mark.asyncio
async def test_get_continents_unauthorized(client: AsyncClient) -> None:
    response = await client.get(f"{BASE_PREFIX}/continents", headers={"X-API-Key": "wrong-key"})
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_get_continents_missing_api_key(client: AsyncClient) -> None:
    response = await client.get(f"{BASE_PREFIX}/continents", headers={"X-API-Key": ""})

    assert response.status_code == 403
    assert response.json() == {"detail": "Invalid or missing internal API key."}


@pytest.mark.asyncio
async def test_get_continents_returns_ordered_list_and_caches(client: AsyncClient) -> None:
    assert cache.get("lookup", CONTINENTS_CACHE_KEY) is None

    response = await client.get(f"{BASE_PREFIX}/continents")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

    sort_orders = [item["sort_order"] for item in data]
    assert sort_orders == sorted(sort_orders)
    assert {"id", "code", "display_name", "sort_order"}.issubset(data[0].keys())
    assert cache.get("lookup", CONTINENTS_CACHE_KEY) is not None


@pytest.mark.asyncio
async def test_get_continents_uses_cached_value_without_fetching(
    client: AsyncClient, monkeypatch: pytest.MonkeyPatch
) -> None:
    cached = [
        {
            "id": 1,
            "code": "EU",
            "display_name": "Europe",
            "sort_order": 1,
        }
    ]
    cache.set("lookup", CONTINENTS_CACHE_KEY, cached)
    fetcher = AsyncMock()
    monkeypatch.setattr(lookup_repo, "list_continents", fetcher)

    response = await client.get(f"{BASE_PREFIX}/continents")

    assert response.status_code == 200
    assert response.json() == cached
    fetcher.assert_not_awaited()


@pytest.mark.asyncio
@pytest.mark.parametrize(("endpoint", "cache_key"), DESCRIBED_LOOKUP_ENDPOINTS)
async def test_get_described_lookups(
    client: AsyncClient, endpoint: str, cache_key: str
) -> None:
    assert cache.get("lookup", cache_key) is None

    response = await client.get(f"{BASE_PREFIX}/{endpoint}")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

    sort_orders = [item["sort_order"] for item in data]
    assert sort_orders == sorted(sort_orders)
    assert {"id", "code", "display_name", "description", "sort_order"}.issubset(data[0].keys())
    assert cache.get("lookup", cache_key) is not None


@pytest.mark.asyncio
async def test_get_calendar_types(client: AsyncClient) -> None:
    response = await client.get(f"{BASE_PREFIX}/calendar-types")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert {"id", "name", "description"}.issubset(data[0].keys())
    assert cache.get("lookup", "calendar_types:all") is not None


@pytest.mark.asyncio
async def test_get_roles(client: AsyncClient) -> None:
    response = await client.get(f"{BASE_PREFIX}/roles")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    codes = {item["code"] for item in data}
    assert {"collector", "admin"}.issubset(codes)
    assert cache.get("lookup", "roles:all") is not None


@pytest.mark.asyncio
async def test_get_grades(client: AsyncClient) -> None:
    response = await client.get(f"{BASE_PREFIX}/grades")
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

    display_orders = [item["display_order"] for item in data]
    assert display_orders == sorted(display_orders)
    assert {"id", "code", "name", "description", "display_order"}.issubset(data[0].keys())
    assert cache.get("lookup", "grades:all") is not None
