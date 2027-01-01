# Banknotes Catalog Next

A web-first banknotes catalog and personal collection manager backed by PostgreSQL.

## Repository layout

- `apps/web/` - Next.js web application.
- `apps/console/` and `apps/mobile/` - reserved for future client applications.
- `banknotes-api/` - Python 3.12+ / FastAPI service for PostgreSQL access.
- `database/` - PostgreSQL provisioning, migrations, and development seeds.
- `docs/` - maintained global architecture.
- `media/` - local media such as flag images; this directory is ignored by Git.

## Documentation

The repository documentation is separated by audience:

- **Human readers:** README files provide repository and component orientation,
  setup, and usage information.
- **Coding agents:** `AGENTS.md` files contain implementation rules and task
  routing. Start with [AGENTS.md](./AGENTS.md).
- **Shared references:** repository architecture and module-local design and
  operations documents describe system behavior and constraints.
- **Copilot:** [.github/copilot-instructions.md](./.github/copilot-instructions.md)
  is a thin entry point to the shared agent instructions.

### Maintained references

- [Architecture](./docs/architecture.md)
- [Database design](./database/docs/database-design.md)
- [Database operations](./database/docs/database-operations.md)
- [API operations](./banknotes-api/docs/banknotes-api-operations.md)
- [Web application](./apps/web/README.md)
- [Banknotes API](./banknotes-api/README.md)

The [archived project plan](./docs/archive/plan.md) is historical material,
not an active source of requirements.

## Local setup

Use the component-specific instructions for complete setup:

- Database provisioning and migrations:
  [Database operations](./database/docs/database-operations.md)
- API environment, dependencies, and running instructions:
  [API operations](./banknotes-api/docs/banknotes-api-operations.md)
- Web dependencies and development server:
  [Web application](./apps/web/README.md)

## Security and data handling

Do not commit real user data, credentials, database files, backups, or
unlicensed catalog content. Keep environment-specific values in ignored
environment files and follow the least-privilege database role boundaries
documented in the database and API operations guides.
