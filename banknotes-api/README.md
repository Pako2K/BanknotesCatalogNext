# Banknote Catalog & Collection API

Internal REST API for trusted backend services that need access to the
PostgreSQL banknote catalog and collection data.

## Documentation

- [API design](./docs/api-design.md) - architecture, layers, routes, caching,
  database access, and error behavior.
- [API operations](./docs/api-operations.md) - environment, running, testing,
  and deployment procedures.
- [Database design](../database/docs/database-design.md) - authoritative
  database schema and domain rules.
- [Repository architecture](../docs/architecture.md) - cross-module boundaries.

## Technology

- Python 3.13+
- FastAPI and Uvicorn
- Pydantic 2 and Pydantic Settings
- Psycopg 3 with an async connection pool
- Process-local `cachetools` TTL caches
- pytest and httpx

## Entry points

- `src/main.py` - application creation, lifespan, health endpoint, and router
  registration.
- `src/routers/` - HTTP routes.
- `src/repositories/` - parameterized PostgreSQL queries.
- `src/schemas/` - Pydantic request and response models.
- `src/cache.py` - process-local cache namespaces.
- `tests/` - asynchronous endpoint and behavior tests.

The API is service-to-service only. Browser clients should call it through a
trusted backend, not directly. Business routes require `X-API-Key`.

For setup and run commands, follow [api-operations.md](./docs/api-operations.md).
