from psycopg import AsyncConnection

from src.schemas.geography import GeographicEntityOut

_SELECT_COLUMNS = """
    id,
    short_name,
    entity_type_id,
    iso_3166_1_3,
    primary_continent_id,
    secondary_continent_id,
    description
"""


async def list_geographic_entities(conn: AsyncConnection) -> list[GeographicEntityOut]:
    """Fetch all geographic entities ordered by id."""
    query = f"""
        SELECT {_SELECT_COLUMNS}
        FROM app.geographic_entity
        ORDER BY id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [GeographicEntityOut.model_validate(row) for row in rows]


async def get_geographic_entity_by_id(
    conn: AsyncConnection, entity_id: int
) -> GeographicEntityOut | None:
    """Fetch a single geographic entity by primary key."""
    query = f"""
        SELECT {_SELECT_COLUMNS}
        FROM app.geographic_entity
        WHERE id = %s;
    """
    async with conn.cursor() as cur:
        await cur.execute(query, (entity_id,))
        row = await cur.fetchone()
    if row is None:
        return None
    return GeographicEntityOut.model_validate(row)
