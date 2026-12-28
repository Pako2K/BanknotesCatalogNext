from fastapi import APIRouter, Depends, HTTPException, status
from psycopg import AsyncConnection

from src.cache import cache
from src.database import get_db
from src.repositories import currency as currency_repo
from src.schemas.currency import CurrencyOut

router = APIRouter(prefix="/currencies", tags=["currency"])

CURRENCIES_LIST_CACHE_KEY = "currencies:all"


def _currency_cache_key(currency_id: int) -> str:
    return f"currencies:{currency_id}"


@router.get("", response_model=list[CurrencyOut])
async def get_currencies(
    db: AsyncConnection = Depends(get_db),
) -> list[CurrencyOut]:
    """Return all currencies with their historical and most recent name periods."""
    cached = cache.get("catalog", CURRENCIES_LIST_CACHE_KEY)
    if cached is not None:
        return cached

    currencies = await currency_repo.list_currencies(db)
    cache.set("catalog", CURRENCIES_LIST_CACHE_KEY, currencies)
    return currencies


@router.get("/{currency_id}", response_model=CurrencyOut)
async def get_currency(
    currency_id: int,
    db: AsyncConnection = Depends(get_db),
) -> CurrencyOut:
    """Return a single currency by id with its name periods."""
    cache_key = _currency_cache_key(currency_id)
    cached = cache.get("catalog", cache_key)
    if cached is not None:
        return cached

    currency = await currency_repo.get_currency_by_id(db, currency_id)
    if currency is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Currency {currency_id} not found.",
        )

    cache.set("catalog", cache_key, currency)
    return currency
