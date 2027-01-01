from collections.abc import AsyncGenerator

from psycopg import AsyncConnection
from psycopg.rows import dict_row
from psycopg_pool import AsyncConnectionPool

from src.config import settings

pool: AsyncConnectionPool | None = None


async def _configure_connection(conn: AsyncConnection) -> None:
    """Set default search_path so 'app' is prioritized while keeping explicit qualification."""
    await conn.execute("SET search_path TO app, public;")
    await conn.commit()


async def init_db_pool() -> None:
    global pool
    pool = AsyncConnectionPool(
        conninfo=settings.database_url,
        min_size=settings.db_pool_min_size,
        max_size=settings.db_pool_max_size,
        kwargs={"row_factory": dict_row},
        configure=_configure_connection,
        open=False,
    )
    await pool.open(wait=True)


async def close_db_pool() -> None:
    global pool
    if pool is not None:
        await pool.close()
        pool = None


async def get_db() -> AsyncGenerator[AsyncConnection, None]:
    """FastAPI dependency yielding an async PostgreSQL connection from the pool."""
    if pool is None:
        raise RuntimeError("Database connection pool is not initialized.")
    async with pool.connection() as conn:
        yield conn
