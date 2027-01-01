from fastapi import APIRouter, Depends
from psycopg import AsyncConnection

from src.cache import get_or_load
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
    return await get_or_load(
        "catalog",
        CATALOG_STATS_CACHE_KEY,
        lambda: stats_repo.get_catalog_stats(db),
    )
