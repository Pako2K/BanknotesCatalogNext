from contextlib import asynccontextmanager

from fastapi import APIRouter, Depends, FastAPI
from fastapi.responses import JSONResponse

from src import database
from src.database import close_db_pool, init_db_pool
from src.exceptions import register_exception_handlers
from src.routers import currency, geography, lookup, stats
from src.security import verify_internal_api_key


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db_pool()
    yield
    await close_db_pool()


app = FastAPI(
    title="Banknote Catalog & Collection API",
    version="0.1.0",
    lifespan=lifespan,
)

register_exception_handlers(app)


@app.get(
    "/banknotes-catalog/health",
    tags=["system"],
    response_model=None,
)
async def health_check() -> dict[str, str] | JSONResponse:
    """Unauthenticated liveness/readiness check for container/process monitors."""
    if database.pool is None:
        return JSONResponse(
            status_code=503,
            content={"status": "degraded", "database": "uninitialized"},
        )
    async with database.pool.connection() as conn:
        await conn.execute("SELECT 1;")
    return {"status": "ok", "database": "connected"}


# All /banknotes-catalog/api/v1 routes inherit global X-API-Key authentication automatically
v1_router = APIRouter(
    prefix="/banknotes-catalog/api/v1",
    dependencies=[Depends(verify_internal_api_key)],
)

v1_router.include_router(lookup.router)
v1_router.include_router(geography.router)
v1_router.include_router(currency.router)
v1_router.include_router(stats.router)

app.include_router(v1_router)
