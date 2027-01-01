# BanknotesCatalogNext Agent Instructions

These instructions apply to all coding agents working in this repository.

## Start with the repository and task routing

At the start of a task:

1. Read [README.md](./README.md) for repository orientation.
2. Use the task-routing table below and read only the documents relevant to the task.
3. Read the most specific `AGENTS.md` file that applies to the files being changed.
4. Inspect only the code needed for the task, using targeted file searches and references. Do not read the whole repository or scan unrelated modules.

Ignore anything in [docs/archive/plan.md](./docs/archive/plan.md).

## Task routing

| Task | Read first | Inspect only as needed |
| --- | --- | --- |
| Repository overview or setup | [Root README](./README.md) | Relevant component README |
| Architecture or cross-service boundaries | [Architecture](./docs/architecture.md) | Relevant component entry points and interfaces |
| Web application | [Web instructions](./apps/web/AGENTS.md), [Web README](./apps/web/README.md) | Relevant route, component, library, and test files |
| Banknotes API | [API README](./banknotes-api/README.md), [API instructions](./banknotes-api/AGENTS.md) | Relevant router, repository, schema, cache, and test files |
| Database schema or domain constraints | [Database design](./docs/database/database-design.md) | Relevant migration files and database tests |
| Database provisioning or migrations | [Database operations](./docs/database/database-operations.md) | Relevant migration or provisioning scripts |
| API setup or operations | [API operations](./docs/banknotes-api/banknotes-api-operations.md) | API configuration and deployment files |
| Historical project setup or initial decisions | [Archived project plan](./docs/archive/plan.md) | Nothing else unless historical context is explicitly needed |

## Source-of-truth rules

- Use the repository README and the task-specific documents listed above as authoritative for their subject.
- If documentation conflicts with code, report the discrepancy and do not silently change either side to resolve it.
- If requirements are unclear or a change spans multiple features, ask for clarification before implementing or recommend to split the task.
- Keep instructions and documentation scoped: do not duplicate global rules in component-specific files.

## Implementation standards

- Make the smallest complete change that satisfies the task.
- Preserve existing behavior outside the requested change.
- Use strong typing and follow the existing module structure and conventions.
- Add or update focused tests for functional changes.
- Avoid creating large files; extract reusable components, services, utilities, hooks, or types when a file becomes difficult to maintain.
- Do not add dependencies unless they solve a concrete requirement.

## Validation and documentation

- Run the smallest relevant test, lint, or build command that covers the change.
- Report the command and result, including failures or tests that could not be run.
- Update documentation directly affected by the change.
- Do not update historical archive documents unless explicitly requested.
- Keep explanations concise and use repository links when referring to files.

## Scope-sensitive work

For architectural changes, database schema changes, new dependencies, or large refactorings:

1. Identify the affected modules and risks.
2. Produce a bounded implementation plan.
3. Estimate the affected files.
4. Wait for confirmation before implementing.

For isolated bug fixes, clearly specified small features, tests, and documentation updates, proceed directly.
