# Banknotes Catalog Web

Next.js web application and server-side integration layer for Banknotes Catalog
Next.

## Documentation

- [Web architecture](./docs/web-architecture.md) - App Router structure,
  component boundaries, API integration, caching, and media handling.
- [Web operations](./docs/web-operations.md) - setup, environment variables,
  development, tests, build, and deployment.
- [API design](../../banknotes-api/docs/api-design.md) - internal API
  architecture and route behavior.
- [Repository architecture](../../docs/architecture.md) - cross-module
  boundaries.

## Getting started

Install dependencies and run the development server from `apps/web/`:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Banknotes API connection

Start `banknotes-api`, then copy `.env.example` to `.env.local` and configure
the API URL and internal API key. These values are server-side only.

## Validation

```bash
npm run lint
npm test
npm run build
```

`npm test` runs the TypeScript tests in `tests/` with Node's built-in test
runner.
