# Banknotes API Agent Instructions

Read [api-design.md](./docs/api-design.md) for architecture and implementation
rules, and [api-operations.md](./docs/api-operations.md) for setup and validation
procedures.

- Inspect only the router, repository, schema, cache, configuration, or test
  files relevant to the task.
- Keep schema models, repositories, and routers in their existing layers.
- Use parameterized SQL with explicit `app.` qualification.
- Keep API-key, database-role, and cache behavior aligned with the design
  document.
- Update affected API documentation and focused tests for behavior changes.
- Do not run services or database operations with migrator credentials.