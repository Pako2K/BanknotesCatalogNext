# Database Agent Instructions

Read [database-design.md](./docs/database-design.md) for schema authority and
[database-operations.md](./docs/database-operations.md) for procedures.

- Inspect only files relevant to the task.
- Never edit an applied migration; create a new numbered migration.
- Apply migrations in numeric order using the migrator role.
- Check migration records before migrations or development seeds; seed files
  are not safely repeatable.
- Keep runtime application access separate from migrator access.
- Update database design and affected API/application documentation when schema
  behavior changes.
- Do not commit credentials, backups, or real user data.
- Do not execute production or destructive operations without an explicit
  target and request.