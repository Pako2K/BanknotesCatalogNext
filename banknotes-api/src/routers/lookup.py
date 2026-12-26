from fastapi import APIRouter, Depends
from psycopg import AsyncConnection

from src.cache import cache
from src.database import get_db
from src.repositories import lookup as lookup_repo
from src.schemas.lookup import ContinentOut

router = APIRouter(tags=["lookup"])

CONTINENTS_CACHE_KEY = "continents:all"


@router.get("/continents", response_model=list[ContinentOut])
async def get_continents(
    db: AsyncConnection = Depends(get_db),
) -> list[ContinentOut]:
    """Return all continents ordered by sort_order."""
    cached = cache.get("lookup", CONTINENTS_CACHE_KEY)
    if cached is not None:
        return cached

    continents = await lookup_repo.list_continents(db)
    cache.set("lookup", CONTINENTS_CACHE_KEY, continents)
    return continents
