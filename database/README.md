# Database

This directory contains the PostgreSQL provisioning, schema migrations,
development seeds, and database documentation for Banknotes Catalog Next.

## Documentation

- [Database design](./docs/database-design.md) - authoritative schema,
  relationships, constraints, and domain rules.
- [Database operations](./docs/database-operations.md) - provisioning,
  migration, verification, and seed procedures.
- [Migrations](./migrations/) - ordered schema changes.
- [Provisioning script](./provision.psql) - creates the selected DEV or PROD
  database and migration/runtime roles.
- [Development seeds](./seeds/) - optional synthetic data for development.

## Key boundaries

- Use separate DEV and PROD databases.
- Apply schema changes with the environment's migrator role.
- Run the application with the environment's least-privilege runtime role,
  never with a migrator role.
- Provisioning grants the runtime role table and sequence access, including
  default privileges for objects created by future migrations.
- Apply migrations in numeric order and do not edit migrations already applied
  to an environment.
- Put each subsequent schema change in a new numbered migration file.
- Check `migration_meta.schema_migrations` before applying migrations or
  development seeds; seed files record `001-seed` through `004-seed`.
- Keep credentials and real database data outside Git.

For exact commands and environment-specific procedures, follow
[database-operations.md](./docs/database-operations.md).