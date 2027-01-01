# Overview and scope

Banknotes Catalog Next is a web-first application organized as a
monorepo. Its main runtime components are a Next.js web application, an
internal Python API, and a PostgreSQL database.

The current scope includes a web-first catalog and personal collection
management application. Other native clients are reserved for the future. The current
media scope includes local flag files, while banknote images are not part of the
repository architecture described here.

## System overview

```text
Browser
  |
  | HTTP
  v
apps/web (Next.js)
  |
  | Server-side HTTP + X-API-Key
  v
banknotes-api (FastAPI)
  |
  | PostgreSQL runtime role
  v
PostgreSQL
```

The browser does not call `banknotes-api` directly. The web application acts as
the trusted backend for browser requests and keeps the API URL and API key
server-side.

## Module boundaries

- `apps/web/` is the current Next.js client and server-side integration layer.
Its detailed module references are
[web architecture](../apps/web/docs/web-architecture.md) and
[web operations](../apps/web/docs/web-operations.md). [Web README](../apps/web/README.md)
is the human-facing entry point, and [Web AGENTS.md](../apps/web/AGENTS.md)
contains web-specific agent instructions.
-   `banknotes-api/` is the internal REST API that provides trusted backend
  services with access to PostgreSQL. Its detailed module references are
  [API design](../banknotes-api/docs/api-design.md) and
  [API operations](../banknotes-api/docs/api-operations.md).
  [API README](../banknotes-api/README.md) is the human-facing entry point,
  and [API AGENTS.md](../banknotes-api/AGENTS.md) contains API-specific agent
  instructions.
-   `database/` owns PostgreSQL provisioning, ordered migrations, development
  seeds, and database operations. Its detailed module references are
  [database design](../database/docs/database-design.md) and
  [database operations](../database/docs/database-operations.md).
  [Database README](../database/README.md) is the human-facing entry point,
  and [Database AGENTS.md](../database/AGENTS.md) contains database-specific
  agent instructions.
- `apps/console/` and `apps/mobile/` are reserved for future clients.
- `docs/` contains repository-level architecture and cross-module
  documentation.
- `media/` is local runtime media storage, including flag images. It is outside
  Git and should be backed up separately or together with the database.

Database access and secrets stay on the server. Future clients should consume
domain behavior through the internal API or another explicit server boundary,
rather than importing web UI code or connecting directly to PostgreSQL.

## Web application

The web application uses Next.js and the App Router. It provides the browser
application and server-side integration with `banknotes-api`.

The documented web boundaries include:

- Browser-facing pages and components.
- Server-side API access that uses the API URL and internal API key.
- Web-server caching for catalog data.
- A media route that serves flag files from local media storage.
- Unit tests for web behavior.

The web module's technical references are:

- [Web architecture](../apps/web/docs/web-architecture.md)
- [Web operations](../apps/web/docs/web-operations.md)

The web README is the human-facing entry point for setup and behavior.

## Internal API

`banknotes-api/` is a Python 3.12+ / FastAPI service using Pydantic v2 and
Psycopg 3. It is intended for trusted backend services, not end-user browser
traffic.

The API:

- Uses the `/banknotes-catalog/api/v1/...` route prefix.
- Requires an `X-API-Key` header for business routes.
- Connects with a PostgreSQL runtime application role.
- Uses process-local TTL caching for read-heavy data.
- Invalidates relevant cache namespaces after successful writes.
- Uses explicit transactions for multi-table writes and maps database integrity
  errors to HTTP responses.

The API module's technical references are:

- [API design](../banknotes-api/docs/api-design.md)
- [API operations](../banknotes-api/docs/api-operations.md)

The [API README](../banknotes-api/README.md) is the human-facing entry point.
The [API AGENTS.md](../banknotes-api/AGENTS.md) contains API-specific
implementation instructions for coding agents.

## Database

PostgreSQL provisioning creates the selected DEV or PROD database, migration
and runtime roles, and the `app` schema. Ordered SQL migrations evolve the
schema and are authoritative for the implemented database structure.

The database design and operations references are:

- [Database design](../database/docs/database-design.md)
- [Database operations](../database/docs/database-operations.md)

The migrator role applies schema changes. The running application uses a
separate least-privilege runtime role and must not use a migrator role.
The [database README](../database/README.md) is the human-facing entry point,
and [database AGENTS.md](../database/AGENTS.md) contains database-specific
agent instructions.

## Data and media flow

The primary catalog data path is:

```text
Browser -> apps/web -> banknotes-api -> PostgreSQL
```

Country and catalog data may be cached in both the web server and API. Cache
lifetimes and invalidation behavior are documented by the relevant web and API
documentation.

Country flag metadata is stored in PostgreSQL. Flag files are stored in local
media storage outside the repository and are served through the web media route.

## Security boundaries

- End users do not call `banknotes-api` directly.
- The API key is a server-side service credential and must not be exposed to
  browser code.
- Database credentials remain in environment configuration and are not
  committed to Git.
- The runtime application role has DML access only; schema migrations use a
  separate migrator role.
- Real user data, database backups, credentials, and unlicensed catalog content
  must not be committed to Git.

## Documentation ownership

- Repository-level architecture: this document.
- Database design and operations: `database/docs/database-design.md` and
  `database/docs/database-operations.md`.
- API design and operations: `banknotes-api/docs/api-design.md` and
  `banknotes-api/docs/api-operations.md`.
- Web architecture and operations: `apps/web/docs/web-architecture.md` and
  `apps/web/docs/web-operations.md`.
- Human-facing module overview: each module's `README.md`.
- Agent-specific implementation rules: repository and module `AGENTS.md`
  files. The repository [AGENTS.md](../AGENTS.md) provides global rules and
  routing; module `AGENTS.md` files provide component-specific rules.
