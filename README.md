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

The current web header provides a persistent login entry. On mobile it appears
beside the brand so the catalog navigation keeps its two-row layout. On screens
narrower than 450 px, the brand icon is hidden and
the login control remains aligned with the title. Above 920 px, the header uses
one row with the navigation aligned to the right and vertically centered. At
920 px and below, the catalog navigation moves to a second row below the brand
and login controls. All menu items remain enabled, including “My Collection”.
The login control and My Collection open the login window for unauthenticated users.
The home-page hero background spans the full main container at every viewport
width, while the content remains centered within the responsive layout.
The header brand icon is served directly from `apps/web/public/brand-icon.png`
without Next.js image optimization.
The responsive hero background is scaled to fit the full hero area without
cropping. A stronger left-side overlay keeps the hero text readable.

## Database setup

The portable PostgreSQL provisioning script and instructions are in [docs/database-operations.md](./docs/database/database-operations.md). Run it once per environment to create the database, roles, and `app` schema, then apply the initial schema migration. See [docs/database/database-design.md](./docs/database/database-design.md) for the MVP tables and relationships.
