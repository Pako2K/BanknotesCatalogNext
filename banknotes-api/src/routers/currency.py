from fastapi import APIRouter, Depends, HTTPException, status
from psycopg import AsyncConnection

from src.cache import get_or_load
from src.database import get_db
from src.repositories import currency as currency_repo
from src.schemas.currency import CurrencyOut

router = APIRouter(prefix="/currencies", tags=["currency"])

CURRENCIES_LIST_CACHE_KEY = "currencies:all"

SERVICE_UNAVAILABLE_RESPONSE = {
    503: {
        "description": "Currency catalog violates the required name-period invariant.",
    }
}


def _currency_cache_key(currency_id: int) -> str:
    return f"currencies:{currency_id}"


@router.get("", response_model=list[CurrencyOut], responses=SERVICE_UNAVAILABLE_RESPONSE)
async def get_currencies(
    db: AsyncConnection = Depends(get_db),
) -> list[CurrencyOut]:
    """Return all currencies with their historical and most recent name periods."""
    return await get_or_load(
        "catalog",
        CURRENCIES_LIST_CACHE_KEY,
        lambda: currency_repo.list_currencies(db),
    )


@router.get(
    "/{currency_id}",
    response_model=CurrencyOut,
    responses=SERVICE_UNAVAILABLE_RESPONSE,
)
async def get_currency(
    currency_id: int,
    db: AsyncConnection = Depends(get_db),
) -> CurrencyOut:
    """Return a single currency by id with its name periods."""
    cache_key = _currency_cache_key(currency_id)

    async def load_currency() -> CurrencyOut:
        currency = await currency_repo.get_currency_by_id(db, currency_id)
        if currency is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Currency {currency_id} not found.",
            )
        return currency

    return await get_or_load("catalog", cache_key, load_currency)
