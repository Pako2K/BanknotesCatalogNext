import pytest
from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient
from psycopg import errors as pg_errors

from src.exceptions import register_exception_handlers


@pytest.mark.parametrize(
    ("exception", "expected_status", "expected_detail"),
    [
        (
            pg_errors.UniqueViolation("duplicate"),
            409,
            "Resource violates a uniqueness constraint.",
        ),
        (
            pg_errors.ForeignKeyViolation("missing parent"),
            422,
            "Referenced parent or related record does not exist, or record is still referenced.",
        ),
        (
            pg_errors.CheckViolation("invalid value"),
            422,
            "Input violates a database check constraint.",
        ),
        (
            pg_errors.RaiseException("trigger rejected"),
            422,
            "Database trigger validation failed.",
        ),
    ],
)
@pytest.mark.asyncio
async def test_postgres_integrity_exception_handlers(
    exception: Exception,
    expected_status: int,
    expected_detail: str,
) -> None:
    app = FastAPI()
    register_exception_handlers(app)

    @app.get("/raise")
    async def raise_exception() -> None:
        raise exception

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://testserver",
    ) as client:
        response = await client.get("/raise")

    assert response.status_code == expected_status
    assert response.json()["detail"] == expected_detail
