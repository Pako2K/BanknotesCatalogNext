from psycopg import AsyncConnection

from src.schemas.lookup import (
    CalendarTypeOut,
    ContinentOut,
    DescribedLookupOut,
    GradeOut,
    RoleOut,
)

_DESCRIBED_LOOKUP_COLUMNS = "id, code, display_name, description, sort_order"


async def _list_described_lookup(
    conn: AsyncConnection, table_name: str
) -> list[DescribedLookupOut]:
    """Fetch rows from a validated *_type lookup table ordered by sort_order, id."""
    # table_name is strictly passed from internal hardcoded repository functions
    query = f"""
        SELECT {_DESCRIBED_LOOKUP_COLUMNS}
        FROM app.{table_name}
        ORDER BY sort_order, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [DescribedLookupOut.model_validate(row) for row in rows]


async def list_continents(conn: AsyncConnection) -> list[ContinentOut]:
    query = """
        SELECT id, code, display_name, sort_order
        FROM app.continent
        ORDER BY sort_order, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [ContinentOut.model_validate(row) for row in rows]


async def list_geographic_entity_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "geographic_entity_type")


async def list_geographic_entity_relation_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "geographic_entity_relation_type")


async def list_currency_geography_relation_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "currency_geography_relation_type")


async def list_banknote_security_feature_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "banknote_security_feature_type")


async def list_banknote_variant_code_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "banknote_variant_code_type")


async def list_banknote_variant_classification_types(
    conn: AsyncConnection,
) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "banknote_variant_classification_type")


async def list_banknote_instrument_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "banknote_instrument_type")


async def list_banknote_composition_types(conn: AsyncConnection) -> list[DescribedLookupOut]:
    return await _list_described_lookup(conn, "banknote_composition_type")


async def list_calendar_types(conn: AsyncConnection) -> list[CalendarTypeOut]:
    query = """
        SELECT id, name, description
        FROM app.calendar_type
        ORDER BY id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [CalendarTypeOut.model_validate(row) for row in rows]


async def list_roles(conn: AsyncConnection) -> list[RoleOut]:
    query = """
        SELECT id, code
        FROM app.role
        ORDER BY id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [RoleOut.model_validate(row) for row in rows]


async def list_grades(conn: AsyncConnection) -> list[GradeOut]:
    query = """
        SELECT id, code, name, description, display_order
        FROM app.grade
        ORDER BY display_order, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [GradeOut.model_validate(row) for row in rows]
