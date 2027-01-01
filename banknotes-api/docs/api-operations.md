# Operations & Deployment Guide

This document covers environment setup, running the API, testing, and
operational maintenance for the Banknote Catalog & Collection API.


## 1. Prerequisites

* **Python:** 3.13 or higher
* **PostgreSQL:** 15 or higher
* **Database Roles (Pre-provisioned):**
  * **DEV:**  `banknotes_dev_app` (runtime DML)
  * **PROD:** `banknotes_prod_app` (runtime DML)

> **Security Rule:** Never configure the API service to connect with a `*_migrator` role. `config.py` will refuse to start if `migrator` appears in `DATABASE_URL`.


## 2. Database initialization

Before starting the API, provision PostgreSQL and apply migrations using the
database operations guide:

- [Database operations](../../database/docs/database-operations.md)

The API must use the environment's runtime role, such as
`banknotes_dev_app` or `banknotes_prod_app`, not a migrator role.


## 3. Application Setup

1. **Create and activate a virtual environment:**

   ```bash
   python3.12 -m venv .venv
   source .venv/bin/activate   # On Windows: .venv\Scripts\activate
   ```

2. **Install dependencies:**

   * **Development (includes pytest, httpx, ruff):**
     ```bash
     pip install -e ".[dev]"
     ```
   * **Production:**
     ```bash
     pip install .
     ```

3. **Configure environment variables:**

   ```bash
   Copy `.env.example` to `.env` in `banknotes-api/`.
   ```

   Generate a strong random `INTERNAL_API_KEY`:

   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```

   Update `.env` with environment-specific values:

   ```env
   APP_ENV=dev
   DATABASE_URL=postgresql://banknotes_dev_app:<password>@localhost:5432/BanknotesCatalog-DEV
   INTERNAL_API_KEY=<generated-secret>
   DB_POOL_MIN_SIZE=2
   DB_POOL_MAX_SIZE=10
   CACHE_TTL_LOOKUP=86400
   CACHE_TTL_CATALOG=3600
   CACHE_TTL_COLLECTION=300
   ```


## 4. Running the API

Run commands from `banknotes-api/`.

### Development Mode (Auto-Reload)

```bash
uvicorn src.main:app --host 127.0.0.1 --port 8000 --reload
```

* Interactive OpenAPI docs: `http://127.0.0.1:8000/docs`
* Health check: `http://127.0.0.1:8000/banknotes-catalog/health`

### Production Mode

> **Important Cache Note:** Because this API uses **process-local in-memory caching** (`cachetools.TTLCache`), **run a single Uvicorn worker (`--workers 1`)**. Running multiple worker processes will cause separate memory caches that do not invalidate each other on writes. With async Psycopg 3 and low traffic, a single worker easily handles hundreds of concurrent requests.

```bash
uvicorn src.main:app --host 0.0.0.0 --port 8000 --workers 1 --proxy-headers
```

*(Terminate TLS/HTTPS at a reverse proxy such as Nginx, Caddy, or a cloud load balancer in front of Uvicorn.)*

#### Optional: Systemd Service Unit (Linux)

Save as `/etc/systemd/system/banknotes-api.service`:

```ini
[Unit]
Description=Banknote Catalog & Collection API
After=network.target postgresql.service

[Service]
Type=simple
User=banknotes
Group=banknotes
WorkingDirectory=/opt/banknotes-api
EnvironmentFile=/opt/banknotes-api/.env
ExecStart=/opt/banknotes-api/.venv/bin/uvicorn src.main:app --host 127.0.0.1 --port 8000 --workers 1 --proxy-headers
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

Enable and start the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now banknotes-api
```


## 5. Verification & Testing

### Smoke Test Endpoints

1. **Unauthenticated Health Check:**
   ```bash
   curl -i http://127.0.0.1:8000/banknotes-catalog/health
   # Expected: HTTP/1.1 200 OK -> {"status":"ok","database":"connected"}
   ```

   If the database pool is unavailable or uninitialized, the endpoint returns
   HTTP 503 with `{"status":"degraded","database":"uninitialized"}`.

2. **Authenticated Endpoint Test:**
   ```bash
   curl -i -H "X-API-Key: <your-internal-api-key>" \
     http://127.0.0.1:8000/banknotes-catalog/api/v1/continents
   ```

3. **Unauthorized Request Check:**
   ```bash
   curl -i http://127.0.0.1:8000/banknotes-catalog/api/v1/continents
   # Expected: HTTP/1.1 403 Forbidden
   ```

### Running the Test Suite

```bash
pytest
```


## 6. Operational Maintenance

* **Manual Cache Reset:** If data is modified directly in PostgreSQL outside the API (e.g., via SQL scripts or `002_seed_lookup.sql` updates), restart the API service (`sudo systemctl restart banknotes-api`) to flush the in-memory cache immediately.
* **Key Rotation:** To rotate `INTERNAL_API_KEY`, update the `.env` file on the API server, restart the API process, and update the `X-API-Key` header secret in your consuming web, desktop, and mobile backend services.
* **Logs:** View live service logs on Linux via:
  ```bash
  journalctl -u banknotes-api -f
  ```
