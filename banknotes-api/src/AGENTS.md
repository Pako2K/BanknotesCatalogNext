# GitHub Copilot Instructions — Banknotes Catalog API

Build the internal REST API in `apps/api/` using **Python 3.12+**, **FastAPI**, **Pydantic v2**, **Psycopg 3 (`AsyncConnectionPool`)**, and **`cachetools` (`TTLCache`)**.
Reference [`docs/database/database-design.md`](../docs/database/database-design.md) for all schema definitions and [`apps/api/README.md`](../apps/api/README.md) for architecture.

## 1. Structure & Routing
* **Layers (`apps/api/src/`):**
  * `schemas/<domain>.py` — Pydantic v2 models (`Create`, `Update`, `Out`). No SQL or HTTP logic.
  * `repositories/<domain>.py` — Async parameterized SQL via `AsyncConnection`. No `HTTPException` or cache logic.
  * `routers/<domain>.py` — FastAPI `APIRouter` endpoints handling HTTP status codes, repositories, and `src.cache`.
* **Mounting:** Register all routers onto `v1_router` in `src/main.py` (prefix `/banknotes-catalog/api/v1`, no trailing `/`). It enforces global `X-API-Key` auth automatically.
* **DB Roles:** Use only `banknotes_dev_app` or `banknotes_prod_app`—never `*_migrator` roles.

## 2. SQL & Database Rules
* Always qualify tables with `app.` (e.g., `app.continent`).
* Always use `%s` parameterized queries and explicit column lists (never `SELECT *` or f-string SQL).
* **Ordering:** `ORDER BY sort_order, id` for lookup tables, `ORDER BY display_order, id` for `grade`, `ORDER BY signature_order` for signatures, and `ORDER BY id` otherwise.
* **Partial Updates (`PATCH`):** Build dynamic `SET col = %s` only from `payload.model_dump(exclude_unset=True)` against a hardcoded column allowlist.
* **Let DB Errors Bubble Up:** Do not catch `psycopg.errors` (`UniqueViolation`, `ForeignKeyViolation`, `CheckViolation`, `RaiseException`); `src/exceptions.py` maps them to HTTP `409`/`422`.

## 3. Schema Invariants (`database-design.md`)
Enforce in Pydantic `@model_validator` and transactions:
1. `banknote_type`: `horizontal_size_mm` and `vertical_size_mm` must both be positive or both `None`.
2. `collection_item`: `purchase_price` and `purchase_price_currency_id` must both be set or both `None`.
3. `banknote_variant`: `POST /variants` must insert the variant and its required primary `catalog_reference` atomically inside `async with conn.transaction():`.
4. `banknote_type.currency_id` and `banknote_variant.currency_id` must match their parent series/type `currency_id`.
5. Year bounds: validate `valid_to_year >= valid_from_year` when `valid_to_year` is present.
6. Non-Gregorian dates on `banknote_variant`: `printed_date_non_gregorian` and `printed_date_non_gregorian_calendar` must both be set or both `None` (and are required if `is_gregorian_date_printed` is `False`).
7. `collection_item`: Require `user_id` on every endpoint and filter SQL strictly by `user_id = %s`.

## 4. Caching & Testing
* **Cache (`src/cache.py`):** Check `cache.get(namespace, key)` before opening a DB connection on `GET`. Populate on miss (`"lookup"`, `"catalog"`, `"collection"`). Invalidate immediately **after** DB commit on any `POST`/`PUT`/`PATCH`/`DELETE`.
* **Status Codes:** `200` (`GET`/`PUT`/`PATCH`), `201` (`POST`), `204` (`DELETE`), `404` (`rowcount == 0`).
* **Tests (`apps/api/tests/`):** Keep `pytest_asyncio_loop_factories` returning `{"selector": asyncio.SelectorEventLoop}` on `win32` in `conftest.py` (never use deprecated `set_event_loop_policy`). Add async tests for every new router.
