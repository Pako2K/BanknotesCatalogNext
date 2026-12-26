# Banknote Catalog & Collection API

Internal RESTful JSON API providing read and write access to the PostgreSQL banknote catalog and user collection database. Designed to serve trusted backend services (web, desktop, and mobile app backends) with sub-millisecond read latency via in-memory caching.

> **Schema Authority:** All table definitions, foreign keys, constraints, and domain rules are defined in [`database-design.md`](./database-design.md). Treat that file as the single source of truth for data modeling.

---

## 1. Tech Stack & Core Libraries

* **Language:** Python 3.12+
* **Web Framework:** FastAPI (async)
* **ASGI Server:** Uvicorn
* **Validation & Serialization:** Pydantic v2
* **Database Driver:** Psycopg 3 (`psycopg[binary,pool]`) using async connection pools (`AsyncConnectionPool`) and raw parameterized SQL (no heavy ORM)
* **Caching:** `cachetools` (`TTLCache`) for in-memory process-level response caching
* **Testing:** `pytest`, `pytest-asyncio`, `httpx`

---

## 2. High-Level Architecture

1. **Service-to-Service Only:** End-users never call this API directly. Only trusted backend services communicate with this API over HTTPS.
2. **Global API Key Authentication:** Every route (except `/health`) is protected at the router/app level via a constant-time `X-API-Key` header check against `INTERNAL_API_KEY`.
3. **In-Memory Read Caching:** Traffic is low and read-heavy. `GET` endpoints cache serialized responses in RAM (`TTLCache`) to achieve sub-millisecond response times without external cache infrastructure (no Redis).
4. **Write-Through Cache Invalidation:** Any successful `POST`, `PUT`, `PATCH`, or `DELETE` immediately invalidates relevant cache namespaces after transaction commit.
5. **Explicit Transactions & Error Mapping:** Multi-table writes execute inside explicit PostgreSQL transactions (`async with conn.transaction():`). PostgreSQL integrity exceptions are mapped cleanly to HTTP `409 Conflict` or `422 Unprocessable Entity`.

---

## 3. Folder Structure

Follow this exact layout when generating new modules:

```text
BanknotesCatalogNext/
├── .github/
│   └── copilot-instructions.md   # Workspace rules for GitHub Copilot
├── banknotes-api/
│   ├── .env/
│   │   ├── .env.example
│   │   └── ...                       # Other .env files
│   ├── src/
│   │   ├── __init__.py
│   │   ├── main.py                   # FastAPI app initialization, lifespan (DB pool), global auth
│   │   ├── config.py                 # Pydantic BaseSettings (DATABASE_URL, INTERNAL_API_KEY, TTLs)
│   │   ├── database.py               # AsyncConnectionPool setup & transaction helpers
│   │   ├── cache.py                  # In-memory TTLCache namespaces & invalidation helpers
│   │   ├── security.py               # Constant-time X-API-Key verification dependency
│   │   ├── exceptions.py             # PostgreSQL error handlers (UniqueViolation -> 409, etc.)
│   │   ├── schemas/                  # Pydantic v2 request/response models by domain
│   │   │   ├── lookup.py             # continent, grade, calendar_type, *_type tables
│   │   │   ├── geography.py          # geographic_entity, name_period, relation, group, issuing_authority
│   │   │   ├── currency.py           # currency, replacement, name_period, unit, unit_quantity_name
│   │   │   ├── banknote.py           # series, type, variant, signatures, security_feature, code, classification, tag
│   │   │   └── collection.py         # user_account, user_role, collection_item
│   │   ├── repositories/             # Parameterized SQL queries & transaction logic
│   │   │   ├── lookup.py
│   │   │   ├── geography.py
│   │   │   ├── currency.py
│   │   │   ├── banknote.py
│   │   │   └── collection.py
│   │   └── routers/                  # FastAPI APIRouter endpoints (/banknotes-catalog/api/v1/...)
│   │       ├── lookup.py
│   │       ├── geography.py
│   │       ├── currency.py
│   │       ├── banknote.py
│   │       └── collection.py
│   ├── tests/
│   │   ├── conftest.py               # Test DB setup, test client, auth headers
│   │   └── ...                       # Domain endpoint & constraint tests
│   ├── pyproject.toml                # Dependencies & ruff/pytest configuration
│   ├── .env.example                  # Required environment variables template
│   └── README.md                     # This file
├── docs
    ├── database
    │   ├── database-operations
    │   └── database-design.md        # Authoritative database schema reference
    └── banknotes-api
        ├── banknotes-api-operations
        └── banknotes-api-design.md             # Authoritative api reference
```

---

## 4. Coding & Domain Rules for AI Agents

When creating or modifying code, strictly obey these rules:

### General API Conventions
* **Prefix:** Version all business routes under `/banknotes-catalog/api/v1/...`.
* **Schema Qualification:** Always qualify tables with the `app.` schema in SQL queries (e.g., `SELECT * FROM app.continent`), as migrations place tables in `app` while `schema_migrations` lives in `migration_meta`.
* **SQL Safety:** Always use parameterized queries (`%s` placeholders in Psycopg 3). Never interpolate user input into SQL strings.
* **Lookup Ordering:** Always order lookup table queries (`continent`, `grade`, etc.) by `sort_order` (or `display_order` for `grade`), then `id`.
* **No Complex Joins/Filters Yet (MVP):** Keep initial endpoints straightforward (`GET` list/by-id, `POST`, `PUT`/`PATCH`, `DELETE` per entity). Design repository functions cleanly so filtering/pagination query parameters can be added later without breaking routes.

### Critical `database-design.md` Invariants
Enforce these rules in Pydantic validators **and** respect them in SQL transactions:
1. **Paired Optional Fields:**
   * `banknote_type`: `horizontal_size_mm` and `vertical_size_mm` must either **both be present** (positive) or **both be null**.
   * `collection_item`: `purchase_price` and `purchase_price_currency_id` must either **both be present** or **both be null**.
2. **Banknote Variant Atomic Creation:**
   * `banknote_variant` has a deferred constraint trigger requiring at least one primary `catalog_reference`.
   * `POST /banknotes-catalog/api/v1/variants` **must** accept the variant fields and its primary `catalog_reference` in a single request payload and insert both within **one database transaction**.
3. **Currency Consistency:**
   * `banknote_type.currency_id` must match its parent `banknote_series.currency_id`, and `banknote_variant.currency_id` must match its parent `banknote_type.currency_id`.
4. **Inclusive Year Bounds:**
   * `valid_from_year` is required; `valid_to_year` is nullable (represents current). Validate `valid_to_year >= valid_from_year` when `valid_to_year` is provided.
5. **Non-Gregorian Dates:**
   * On `banknote_variant`, if `printed_date_non_gregorian` is provided, `printed_date_non_gregorian_calendar` must also be provided (and vice versa).
6. **Collection Ownership:**
   * `collection_item` endpoints must scope reads and writes by `user_id` passed by the trusted calling backend.

### Caching Rules
* **Lookup Namespace (`ttl=86400` / 24h):** Cache all `GET` responses for lookup tables. Clear the entire lookup namespace on any lookup write.
* **Catalog Namespace (`ttl=3600` / 1h):** Cache `GET` responses for geography, currency, and banknote catalog entities. Clear the relevant domain cache on any write to that domain.
* **Collection Namespace (`ttl=300` / 5m or uncached):** Cache per-user collection reads briefly or query directly; always invalidate that specific user's cache key on any write to `app.collection_item`.

---

## 5. Development Workflow

1. **Environment Setup:**
   * Copy `.env.example` to `.env` and configure `DATABASE_URL` and `INTERNAL_API_KEY`.
   * Install dependencies: `pip install -e ".[dev]"`
2. **Implementation Order:**
   * Build core infrastructure first (`config.py`, `database.py`, `security.py`, `cache.py`, `exceptions.py`, `main.py`).
   * Implement domains sequentially (`schemas` -> `repositories` -> `routers` -> `tests`) in migration order:
     1. `lookup` (`001_lookup.sql`)
     2. `geography` (`003_geography.sql`)
     3. `currency` (`004_currency.sql`)
     4. `banknote` (`005_banknote.sql`)
     5. `collection` (`006_collection.sql`)
3. **Verify Against Real Migrations:**
   * Run `pytest` against a test PostgreSQL instance initialized with migrations `000` through `006` to confirm all triggers, composite foreign keys, and check constraints behave properly.
