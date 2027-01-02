# Web operations

This document covers setup, environment, development, validation, and
deployment for the Next.js web application.

## Prerequisites

- Node.js 22.18 or later for the test runner used by this module.
- npm.
- A running `banknotes-api` instance for API-backed pages.
- PostgreSQL and the API configured when exercising catalog data.

## Installation

Run commands from `apps/web/`:

```bash
npm install
```

Use `npm ci` when reproducing the committed lockfile environment.

## Environment

Copy `.env.example` to `.env.local` and configure:

```env
BANKNOTES_API_URL=http://127.0.0.1:8000
BANKNOTES_API_KEY=<internal-api-key>
LOCAL_MEDIA_ROOT=../../media
NEXT_PUBLIC_MEDIA_BASE_URL=/media/flags
```

`BANKNOTES_API_URL` and `BANKNOTES_API_KEY` are server-side only.
`LOCAL_MEDIA_ROOT` is resolved from the web process working directory.
For repository-local flags, use `../../media` as shown above.
`NEXT_PUBLIC_MEDIA_BASE_URL` is public configuration and must be set before
building if the default `/media/flags` is not appropriate.

## Development

Start the API, then start the web application:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validation

Run the smallest relevant command:

```bash
npm run lint
npm test
npm run build
```

`npm test` runs:

- Node's built-in test runner for TypeScript utility tests in `tests/unit/`;
- Vitest for component and App Router tests in `tests/components/` and
  `tests/pages/`.

Shared component-test setup is in `tests/setup.ts`.

## API and cache behavior

The web server caches catalog responses for 300 seconds, with a 600-second
expiration. The API has its own longer process-local cache. Direct database
changes may take longer to appear through both cache layers.

If API-backed data cannot be loaded, countries-page navigation remains
available and the page offers retry behavior.

## Media

The default media root is `media` relative to `apps/web/`; repository-local
flag storage is reached with `../../media`.

The media route supports SVG, PNG, WebP, and JPG and serves public files with
an hour-long cache header.

## Production

Use `npm run build` before deployment and start the build with `npm start`.
Provide server-side API configuration and local media configuration in the
deployment environment.