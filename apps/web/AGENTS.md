# Web Agent Instructions

Read [web-architecture.md](./docs/web-architecture.md) and
[web-operations.md](./docs/web-operations.md) before changing this module.

- Inspect only the route, component, library, style, or test files relevant to
  the task.
- Keep API credentials server-side; never expose `BANKNOTES_API_KEY` through
  browser code or `NEXT_PUBLIC_*`.
- Follow existing App Router, server-component, caching, and media patterns.
- Update focused tests and affected web documentation for behavior changes.
- Run the smallest relevant lint, test, or build command.

Next.js 16 behavior can differ from older conventions. If a task depends on a
Next.js API or framework convention, consult the installed documentation under
`node_modules/next/dist/docs/` before editing.
