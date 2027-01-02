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

## Source layout

The application uses Next.js App Router pages under `src/app/`. Components are
grouped by feature in `src/components/countries/`, `home-page/`, `search-box/`,
and `site-header/`; reusable controls and primitives live in
`src/components/ui/`. Server-side API integration is under
`src/lib/banknotes-api/`.

## Banknotes API connection

Start `banknotes-api`, then copy `.env.example` to `.env.local` and configure
the API URL and internal API key. These values are server-side only.

## Validation

```bash
npm run lint
npm test
npm run build
```

`npm test` runs both test suites:

- Node's built-in test runner for utility tests in `tests/unit/`;
- Vitest with jsdom and Testing Library for component and App Router tests in
  `tests/components/` and `tests/pages/`.

Test setup shared by the component tests is in `tests/setup.ts`.
