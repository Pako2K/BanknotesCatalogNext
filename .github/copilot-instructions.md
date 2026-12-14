# BanknotesCatalogNext project instructions

At the start of every new chat, before answering or changing files:

1. Read `plan.md`.
2. Read `docs/architecture.md`.
3. Read `README.md`.
4. If the task touches the database, read:
   - `docs/database/database-design.md`
   - `docs/database/database-operations.md`
5. If the task touches `apps/web`, read `apps/web/AGENTS.md`.

All those documents are authoritative.

When documentation conflicts with existing code:
- Highlight the discrepancy.
- Do not silently modify either documentation or code to resolve it.
  
Do not rely on earlier chat context for project rules. If the
documents conflict or are ambiguous, identify the conflict and
ask before making a consequential change.

If the task is not clear, ask for clarification. If the requirement 
involves more than one feature, break it down into smaller tasks and 
ask for confirmation before implementing each task.

For trivial tasks like isolated bug fixes, small features, tests, documentation updates,
and clearly specified tasks, proceed directly with the changes.

Non-trivial tasks include, but are not limited to:
- Architectural changes
- Database schema changes
- New dependencies
- Large refactorings
- Changes affecting multiple modules

For non-trivial tasks:
1. Analyse the requirements.
2. Identify impacted modules.
3. Identify risks and assumptions.
4. Produce an implementation plan.
5. Estimate affected files.
6. Wait for confirmation before proceeding.

Coding standards:
- Avoid large files, bigger than 200-300 lines, unless necessary. When a file 
becomes too big, extract:
  - reusable components
  - services
  - utilities
  - hooks
  - types
- Use modular code organization.
- Create appropriate folder structure for the source code.
- Implement the smallest change that satisfies the requirement.
- Create and update unit tests for all new and updated functional code.
- Use strong typing.

After every change in the code update the relevant documentation in 
the `docs` folder. Update the following docs also when required:
1. `plan.md`.
2. `README.md`.
3. `docs/architecture.md`.

This doc can also be updated if additinal rules or documentation are required.

Minimize token usage:

- Avoid repeating requirements already documented.
- Avoid restating large code blocks unless requested.
- Avoid regenerating unchanged files.
- Modify only affected files.
- Keep explanations concise unless detailed reasoning is requested.
