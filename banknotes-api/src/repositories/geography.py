from psycopg import AsyncConnection

from src.schemas.geography import GeographicEntityOut

_BASE_QUERY = """
    SELECT
        ge.id,
        ge.short_name,
        ge.entity_type_id,
        ge.iso_3166_1_3,
        ge.primary_continent_id,
        ge.secondary_continent_id,
        ge.description,
        latest_flag.storage_key AS flag_storage_key,
        lifespan.valid_from,
        lifespan.valid_to
    FROM app.geographic_entity AS ge
    LEFT JOIN LATERAL (
        SELECT gef.storage_key
        FROM app.geographic_entity_flag AS gef
        WHERE gef.geographic_entity_id = ge.id
        ORDER BY
            (gef.valid_to_year IS NULL) DESC,
            gef.valid_from_year DESC
        LIMIT 1
    ) AS latest_flag ON true
    LEFT JOIN LATERAL (
        SELECT
            MIN(gen.valid_from_year) AS valid_from,
            CASE
                WHEN BOOL_OR(gen.valid_to_year IS NULL) THEN NULL
                ELSE MAX(gen.valid_to_year)
            END AS valid_to
        FROM app.geographic_entity_name_period AS gen
        WHERE gen.geographic_entity_id = ge.id
    ) AS lifespan ON true
"""


async def list_geographic_entities(conn: AsyncConnection) -> list[GeographicEntityOut]:
    """Fetch all geographic entities ordered by id."""
    query = f"""
        {_BASE_QUERY}
        ORDER BY ge.id;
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
        {_BASE_QUERY}
        WHERE ge.id = %s;
    """
    async with conn.cursor() as cur:
        await cur.execute(query, (entity_id,))
        row = await cur.fetchone()
    if row is None:
        return None
    return GeographicEntityOut.model_validate(row)
