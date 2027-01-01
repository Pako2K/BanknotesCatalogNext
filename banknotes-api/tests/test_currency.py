from unittest.mock import AsyncMock

import pytest
from httpx import AsyncClient

from src.cache import cache
from src.exceptions import CatalogInvariantError
from src.repositories import currency as currency_repo
from src.repositories.currency import _resolve_most_recent_name
from src.routers.currency import CURRENCIES_LIST_CACHE_KEY, _currency_cache_key
from src.schemas.currency import CurrencyNamePeriodOut

BASE_PATH = "/banknotes-catalog/api/v1/currencies"


def test_resolve_most_recent_name_prefers_active_period() -> None:
    p1 = CurrencyNamePeriodOut(
        id=1,
        currency_id=10,
        short_name="Old Peso",
        official_name="Old Peso",
        valid_from_year=1950,
        valid_to_year=1990,
    )
    p2 = CurrencyNamePeriodOut(
        id=2,
        currency_id=10,
        short_name="Peso",
        official_name="New Peso",
        valid_from_year=1991,
        valid_to_year=None,
    )
    assert _resolve_most_recent_name([p1, p2]).id == 2


def test_resolve_most_recent_name_falls_back_to_latest_historical_period() -> None:
    p1 = CurrencyNamePeriodOut(
        id=1,
        currency_id=20,
        short_name="Reichsmark",
        official_name="Reichsmark",
        valid_from_year=1924,
        valid_to_year=1948,
    )
    p2 = CurrencyNamePeriodOut(
        id=2,
        currency_id=20,
        short_name="Deutsche Mark",
        official_name="Deutsche Mark",
        valid_from_year=1948,
        valid_to_year=2001,
    )
    resolved = _resolve_most_recent_name([p1, p2])
    assert resolved is not None
    assert resolved.id == 2
    assert resolved.short_name == "Deutsche Mark"


def test_resolve_most_recent_name_rejects_currency_without_periods() -> None:
    with pytest.raises(
        CatalogInvariantError,
        match="Currency has no associated currency_name_period records",
    ):
        _resolve_most_recent_name([])


@pytest.mark.asyncio
async def test_get_currencies_unauthorized(client: AsyncClient) -> None:
    response = await client.get(BASE_PATH, headers={"X-API-Key": "wrong-key"})
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_get_currencies_missing_periods_returns_service_unavailable(
    client: AsyncClient, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        currency_repo,
        "list_currencies",
        AsyncMock(
            side_effect=CatalogInvariantError(
                "Currency has no associated currency_name_period records."
            )
        ),
    )

    response = await client.get(BASE_PATH)

    assert response.status_code == 503
    assert response.json() == {
        "detail": "Currency has no associated currency_name_period records."
    }


@pytest.mark.asyncio
async def test_get_currencies_list_and_cache(client: AsyncClient) -> None:
    assert cache.get("catalog", CURRENCIES_LIST_CACHE_KEY) is None

    response = await client.get(BASE_PATH)
    assert response.status_code == 200

    data = response.json()
    assert isinstance(data, list)
    assert cache.get("catalog", CURRENCIES_LIST_CACHE_KEY) is not None

    if data:
        first = data[0]
        assert {"id", "iso_4217_3", "description", "current_name", "name_periods"}.issubset(
            first.keys()
        )
        assert first["current_name"] is not None
        assert isinstance(first["name_periods"], list)
        assert len(first["name_periods"]) >= 1


@pytest.mark.asyncio
async def test_get_currency_by_id_and_not_found(client: AsyncClient) -> None:
    missing_resp = await client.get(f"{BASE_PATH}/999999999")
    assert missing_resp.status_code == 404

    list_resp = await client.get(BASE_PATH)
    currencies = list_resp.json()
    if currencies:
        target_id = currencies[0]["id"]
        item_resp = await client.get(f"{BASE_PATH}/{target_id}")
        assert item_resp.status_code == 200
        body = item_resp.json()
        assert body["id"] == target_id
        assert body["current_name"] is not None
        assert cache.get("catalog", _currency_cache_key(target_id)) is not None


@pytest.mark.asyncio
async def test_get_currency_missing_periods_returns_service_unavailable(
    client: AsyncClient, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        currency_repo,
        "get_currency_by_id",
        AsyncMock(
            side_effect=CatalogInvariantError(
                "Currency has no associated currency_name_period records."
            )
        ),
    )

    response = await client.get(f"{BASE_PATH}/10")

    assert response.status_code == 503
    assert response.json() == {
        "detail": "Currency has no associated currency_name_period records."
    }
