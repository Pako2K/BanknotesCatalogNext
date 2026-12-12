# Initial architecture

This repository is organized as a small monorepo so additional client applications can be added without moving the web app or database code.

## Boundaries

- `apps/web` is the first client and will contain the Next.js application.
- `apps/console` and `apps/mobile` are reserved for future clients; neither is part of the MVP.
- `database` owns PostgreSQL provisioning scripts, schema migrations, and optional synthetic development seeds.
- `packages/shared` is for client-safe contracts or utilities only, added when there is a concrete shared use. Database access and secrets stay server-side.

The web app may provide the initial server/API capabilities. Keep data access behind server/API boundaries so future clients can use the same domain behavior without importing web UI code.

## Data and scope

PostgreSQL provisioning creates one selected dev/prod database, migration/runtime roles, and an `app` schema. Ordered SQL migrations create and evolve the tables; the initial schema is split across [000_bookkeeping.sql](../database/migrations/000_bookkeeping.sql), [001_lookup.sql](../database/migrations/001_lookup.sql), [002_seed_lookup.sql](../database/migrations/002_seed_lookup.sql), [003_geography.sql](../database/migrations/003_geography.sql), [004_currency.sql](../database/migrations/004_currency.sql), [005_banknote.sql](../database/migrations/005_banknote.sql), and [006_collection.sql](../database/migrations/006_collection.sql), and is documented in [database-design.md](./database/database-design.md). Apply migrations with the migrator role and keep runtime and migration credentials separate. The MVP excludes images, public collection sharing, and native client applications.
