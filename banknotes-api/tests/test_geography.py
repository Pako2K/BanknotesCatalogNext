import pytest
from httpx import AsyncClient

from src.cache import cache
from src.routers.geography import ENTITIES_LIST_CACHE_KEY, _entity_cache_key

BASE_PATH = "/banknotes-catalog/api/v1/geographic-entities"


@pytest.mark.asyncio
async def test_get_geographic_entities_unauthorized(client: AsyncClient) -> None:
    response = await client.get(BASE_PATH, headers={"X-API-Key": "wrong-key"})
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_get_geographic_entities_list_and_cache(client: AsyncClient) -> None:
    assert cache.get("catalog", ENTITIES_LIST_CACHE_KEY) is None

    response = await client.get(BASE_PATH)
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert cache.get("catalog", ENTITIES_LIST_CACHE_KEY) is not None

    if data:
        expected_keys = {
            "id",
            "short_name",
            "entity_type_id",
            "iso_3166_1_3",
            "primary_continent_id",
            "secondary_continent_id",
            "description",
            "valid_from",
            "valid_to",
        }
        assert expected_keys.issubset(data[0].keys())


@pytest.mark.asyncio
async def test_get_geographic_entity_by_id_and_not_found(client: AsyncClient) -> None:
    missing_resp = await client.get(f"{BASE_PATH}/999999999")
    assert missing_resp.status_code == 404

    list_resp = await client.get(BASE_PATH)
    entities = list_resp.json()
    if entities:
        target_id = entities[0]["id"]
        item_resp = await client.get(f"{BASE_PATH}/{target_id}")
        assert item_resp.status_code == 200
        assert item_resp.json()["id"] == target_id
        assert cache.get("catalog", _entity_cache_key(target_id)) is not None
