# API design

This document describes the internal REST API's current architecture and
implementation boundaries.

## Runtime boundaries

- End users do not call this API directly.
- Trusted backend services call routes under
  `/banknotes-catalog/api/v1/...`.
- Business routes require the `X-API-Key` header.
- `/banknotes-catalog/health` is unauthenticated.
- The API connects to PostgreSQL using the environment's runtime application
  role, never a migrator role.

## Layering

- `src/schemas/` - Pydantic request/response models.
- `src/repositories/` - parameterized SQL and database operations.
- `src/routers/` - FastAPI routes and HTTP behavior.
- `src/cache.py` - process-local TTL cache namespaces.
- `src/database.py` - async connection pool and database dependency.
- `src/security.py` - internal API-key verification.
- `src/exceptions.py` - PostgreSQL error-to-HTTP mappings.
- `src/main.py` - application, lifespan, health endpoint, and router mounting.

Keep SQL out of routers and HTTP/cache concerns out of repositories.

## Routes

The current business API exposes:

- lookup tables under the API v1 prefix;
- geographic entities by list and ID;
- currencies by list and ID, including historical name periods;
- aggregate catalog statistics.

Route implementation is under `src/routers/`; FastAPI response models and
Pydantic validation belong in `src/schemas/`.

Every currency must have at least one `currency_name_period` record. The
`current_name` response field is selected from the active period
(`valid_to_year` is `null`) or, when no active period exists, the latest ended
period. A periodless currency indicates a catalog invariant violation and
causes currency list/detail routes to return HTTP 503.

## Database access

- Use `app.` qualification for application tables.
- Use Psycopg placeholders for values; do not interpolate user input into SQL.
- Keep explicit column lists rather than `SELECT *`.
- Use the database design document as the authority for schema and domain
  constraints.
- Map database integrity failures through `src/exceptions.py`.

## Caching

The API uses process-local, thread-safe TTL caches:

- `lookup` - lookup tables;
- `catalog` - catalog entities and statistics;
- `collection` - reserved for collection data.

Cache behavior is configured by `CACHE_TTL_LOOKUP`,
`CACHE_TTL_CATALOG`, and `CACHE_TTL_COLLECTION`.

The API is designed for a single Uvicorn worker because cache invalidation
cannot coordinate between independent process-local caches.

## Testing

Tests use pytest, pytest-asyncio, and httpx against the FastAPI ASGI app.
The test configuration initializes the PostgreSQL pool and clears API caches
before tests.

Add focused tests for new routes, authentication behavior, cache behavior,
validation, and database error mappings.