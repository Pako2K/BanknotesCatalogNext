from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from psycopg import errors as pg_errors


class CatalogInvariantError(Exception):
    """Raised when persisted catalog data violates a required application invariant."""


def register_exception_handlers(app: FastAPI) -> None:
    """Map PostgreSQL integrity and constraint errors to clean HTTP status codes."""

    @app.exception_handler(CatalogInvariantError)
    async def catalog_invariant_handler(
        request: Request, exc: CatalogInvariantError
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={"detail": str(exc)},
        )

    @app.exception_handler(pg_errors.UniqueViolation)
    async def unique_violation_handler(
        request: Request, exc: pg_errors.UniqueViolation
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "detail": "Resource violates a uniqueness constraint.",
                "constraint": exc.diag.constraint_name,
            },
        )

    @app.exception_handler(pg_errors.ForeignKeyViolation)
    async def fk_violation_handler(
        request: Request, exc: pg_errors.ForeignKeyViolation
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content={
                "detail": "Referenced parent or related record does not exist, or record is still referenced.",
                "constraint": exc.diag.constraint_name,
            },
        )

    @app.exception_handler(pg_errors.CheckViolation)
    async def check_violation_handler(
        request: Request, exc: pg_errors.CheckViolation
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content={
                "detail": "Input violates a database check constraint.",
                "constraint": exc.diag.constraint_name,
            },
        )

    @app.exception_handler(pg_errors.RaiseException)
    async def trigger_exception_handler(
        request: Request, exc: pg_errors.RaiseException
    ) -> JSONResponse:
        # Catches custom errors from deferred triggers (e.g., missing primary catalog_reference)
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content={
                "detail": exc.diag.message_primary or "Database trigger validation failed.",
            },
        )
