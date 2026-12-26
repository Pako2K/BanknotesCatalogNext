from psycopg import AsyncConnection

from src.schemas.lookup import ContinentOut


async def list_continents(conn: AsyncConnection) -> list[ContinentOut]:
    """Fetch all continents ordered by sort_order, then id."""
    query = """
        SELECT id, code, display_name, sort_order
        FROM app.continent
        ORDER BY sort_order, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        rows = await cur.fetchall()
    return [ContinentOut.model_validate(row) for row in rows]
