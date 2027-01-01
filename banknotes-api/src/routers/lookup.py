from fastapi import APIRouter, Depends
from psycopg import AsyncConnection

from src.cache import get_or_load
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

CONTINENTS_CACHE_KEY = "continents:all"


@router.get("/continents", response_model=list[ContinentOut])
async def get_continents(db: AsyncConnection = Depends(get_db)) -> list[ContinentOut]:
    return await get_or_load(
        "lookup",
        CONTINENTS_CACHE_KEY,
        lambda: lookup_repo.list_continents(db),
    )


@router.get("/geographic-entity-types", response_model=list[DescribedLookupOut])
async def get_geographic_entity_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "geographic_entity_types:all",
        lambda: lookup_repo.list_geographic_entity_types(db),
    )


@router.get("/geographic-entity-relation-types", response_model=list[DescribedLookupOut])
async def get_geographic_entity_relation_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "geographic_entity_relation_types:all",
        lambda: lookup_repo.list_geographic_entity_relation_types(db),
    )


@router.get("/currency-geography-relation-types", response_model=list[DescribedLookupOut])
async def get_currency_geography_relation_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "currency_geography_relation_types:all",
        lambda: lookup_repo.list_currency_geography_relation_types(db),
    )


@router.get("/banknote-security-feature-types", response_model=list[DescribedLookupOut])
async def get_banknote_security_feature_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "banknote_security_feature_types:all",
        lambda: lookup_repo.list_banknote_security_feature_types(db),
    )


@router.get("/banknote-variant-code-types", response_model=list[DescribedLookupOut])
async def get_banknote_variant_code_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "banknote_variant_code_types:all",
        lambda: lookup_repo.list_banknote_variant_code_types(db),
    )


@router.get("/banknote-variant-classification-types", response_model=list[DescribedLookupOut])
async def get_banknote_variant_classification_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "banknote_variant_classification_types:all",
        lambda: lookup_repo.list_banknote_variant_classification_types(db),
    )


@router.get("/banknote-instrument-types", response_model=list[DescribedLookupOut])
async def get_banknote_instrument_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "banknote_instrument_types:all",
        lambda: lookup_repo.list_banknote_instrument_types(db),
    )


@router.get("/banknote-composition-types", response_model=list[DescribedLookupOut])
async def get_banknote_composition_types(
    db: AsyncConnection = Depends(get_db),
) -> list[DescribedLookupOut]:
    return await get_or_load(
        "lookup",
        "banknote_composition_types:all",
        lambda: lookup_repo.list_banknote_composition_types(db),
    )


@router.get("/calendar-types", response_model=list[CalendarTypeOut])
async def get_calendar_types(db: AsyncConnection = Depends(get_db)) -> list[CalendarTypeOut]:
    return await get_or_load(
        "lookup",
        "calendar_types:all",
        lambda: lookup_repo.list_calendar_types(db),
    )


@router.get("/roles", response_model=list[RoleOut])
async def get_roles(db: AsyncConnection = Depends(get_db)) -> list[RoleOut]:
    return await get_or_load("lookup", "roles:all", lambda: lookup_repo.list_roles(db))


@router.get("/grades", response_model=list[GradeOut])
async def get_grades(db: AsyncConnection = Depends(get_db)) -> list[GradeOut]:
    return await get_or_load("lookup", "grades:all", lambda: lookup_repo.list_grades(db))
