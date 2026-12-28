from collections.abc import Awaitable, Callable
from typing import TypeVar

from fastapi import APIRouter, Depends
from psycopg import AsyncConnection

from src.cache import cache
from src.database import get_db
from src.repositories import lookup as lookup_repo
from src.schemas.lookup import (
    CalendarTypeOut,
    ContinentOut,
    DescribedLookupOut,
    GradeOut,
    RoleOut,
)

router = APIRouter(tags=["lookup"])

T = TypeVar("T")

CONTINENTS_CACHE_KEY = "continents:all"


async def _cached_lookup(
    cache_key: str,
    db: AsyncConnection,
    fetcher: Callable[[AsyncConnection], Awaitable[list[T]]],
) -> list[T]:
    cached = cache.get("lookup", cache_key)
    if cached is not None:
        return cached

    items = await fetcher(db)
    cache.set("lookup", cache_key, items)
    return items


@router.get("/continents", response_model=list[ContinentOut])
async def get_continents(db: AsyncConnection = Depends(get_db)) -> list[ContinentOut]:
    return await _cached_lookup(CONTINENTS_CACHE_KEY, db, lookup_repo.list_continents)


@router.get("/geographic-entity-types", response_model=list[DescribedLookupOut])
async def get_geographic_entity_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "geographic_entity_types:all", db, lookup_repo.list_geographic_entity_types
    )


@router.get("/geographic-entity-relation-types", response_model=list[DescribedLookupOut])
async def get_geographic_entity_relation_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "geographic_entity_relation_types:all",
        db,
        lookup_repo.list_geographic_entity_relation_types,
    )


@router.get("/currency-geography-relation-types", response_model=list[DescribedLookupOut])
async def get_currency_geography_relation_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "currency_geography_relation_types:all",
        db,
        lookup_repo.list_currency_geography_relation_types,
    )


@router.get("/banknote-security-feature-types", response_model=list[DescribedLookupOut])
async def get_banknote_security_feature_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "banknote_security_feature_types:all",
        db,
        lookup_repo.list_banknote_security_feature_types,
    )


@router.get("/banknote-variant-code-types", response_model=list[DescribedLookupOut])
async def get_banknote_variant_code_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "banknote_variant_code_types:all",
        db,
        lookup_repo.list_banknote_variant_code_types,
    )


@router.get("/banknote-variant-classification-types", response_model=list[DescribedLookupOut])
async def get_banknote_variant_classification_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "banknote_variant_classification_types:all",
        db,
        lookup_repo.list_banknote_variant_classification_types,
    )


@router.get("/banknote-instrument-types", response_model=list[DescribedLookupOut])
async def get_banknote_instrument_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "banknote_instrument_types:all",
        db,
        lookup_repo.list_banknote_instrument_types,
    )


@router.get("/banknote-composition-types", response_model=list[DescribedLookupOut])
async def get_banknote_composition_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await _cached_lookup(
        "banknote_composition_types:all",
        db,
        lookup_repo.list_banknote_composition_types,
    )


@router.get("/calendar-types", response_model=list[CalendarTypeOut])
async def get_calendar_types(db: AsyncConnection = Depends(get_db)) -> list[CalendarTypeOut]:
    return await _cached_lookup("calendar_types:all", db, lookup_repo.list_calendar_types)


@router.get("/roles", response_model=list[RoleOut])
async def get_roles(db: AsyncConnection = Depends(get_db)) -> list[RoleOut]:
    return await _cached_lookup("roles:all", db, lookup_repo.list_roles)


@router.get("/grades", response_model=list[GradeOut])
async def get_grades(db: AsyncConnection = Depends(get_db)) -> list[GradeOut]:
    return await _cached_lookup("grades:all", db, lookup_repo.list_grades)
