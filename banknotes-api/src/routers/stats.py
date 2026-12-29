from fastapi import APIRouter, Depends
from psycopg import AsyncConnection

from src.cache import cache
from src.database import get_db
from src.repositories import stats as stats_repo
from src.schemas.stats import CatalogStatsOut

router = APIRouter(prefix="/stats", tags=["stats"])

CATALOG_STATS_CACHE_KEY = "stats:catalog"


@router.get("/catalog", response_model=CatalogStatsOut)
async def get_catalog_stats(
    db: AsyncConnection = Depends(get_db),
) -> CatalogStatsOut:
    """Return aggregate catalog statistics including distinct face-value denominations."""
    cached = cache.get("catalog", CATALOG_STATS_CACHE_KEY)
    if cached is not None:
        return cached

    stats = await stats_repo.get_catalog_stats(db)
    cache.set("catalog", CATALOG_STATS_CACHE_KEY, stats)
    return stats
