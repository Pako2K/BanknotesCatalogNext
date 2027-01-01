from fastapi import APIRouter, Depends, HTTPException, status
from psycopg import AsyncConnection

from src.cache import get_or_load
from src.database import get_db
from src.repositories import geography as geography_repo
from src.schemas.geography import GeographicEntityOut

router = APIRouter(prefix="/geographic-entities", tags=["geography"])

ENTITIES_LIST_CACHE_KEY = "geographic_entities:all"


def _entity_cache_key(entity_id: int) -> str:
    return f"geographic_entities:{entity_id}"


@router.get("", response_model=list[GeographicEntityOut])
async def get_geographic_entities(
    db: AsyncConnection = Depends(get_db),
) -> list[GeographicEntityOut]:
    """Return all geographic entities ordered by id."""
    return await get_or_load(
        "catalog",
        ENTITIES_LIST_CACHE_KEY,
        lambda: geography_repo.list_geographic_entities(db),
    )


@router.get("/{entity_id}", response_model=GeographicEntityOut)
async def get_geographic_entity(
    entity_id: int,
    db: AsyncConnection = Depends(get_db),
) -> GeographicEntityOut:
    """Return a single geographic entity by id."""
    cache_key = _entity_cache_key(entity_id)

    async def load_entity() -> GeographicEntityOut:
        entity = await geography_repo.get_geographic_entity_by_id(db, entity_id)
        if entity is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Geographic entity {entity_id} not found.",
            )
        return entity

    return await get_or_load("catalog", cache_key, load_entity)
