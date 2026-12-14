# Banknotes Catalog

A web-first catalog and personal collection manager. See [plan.md](./plan.md) for product scope, decisions, and the development plan.

## Repository layout

- `apps/web/` — Next.js web application with the initial catalog navigation shell.
- `apps/console/` — reserved for a future console client.
- `apps/mobile/` — reserved for a possible future mobile client.
- `packages/shared/` — small, client-safe contracts or utilities shared by clients when needed.
- `database/provision.psql` — creates an environment database, roles, and base schema.
- `database/migrations/` — ordered SQL files for tables, keys, relations, and later schema changes.
- `database/seeds/` — optional synthetic development data only.
- `docs/` — architecture, database design, and operational documentation.

The clients should use server/API boundaries for data access. Keep database access and credentials on the server; do not put real user data, credentials, database files, or unlicensed catalog content in Git.

## Database setup

The portable PostgreSQL provisioning script and instructions are in [docs/database-operations.md](./docs/database/database-operations.md). Run it once per environment to create the database, roles, and `app` schema, then apply the initial schema migration. See [docs/database/database-design.md](./docs/database/database-design.md) for the MVP tables and relationships.
