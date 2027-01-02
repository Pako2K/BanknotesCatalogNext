# Web architecture

This document describes the current Next.js web module and its integration
boundaries.

## Runtime structure

The application uses Next.js 16, React 19, the App Router, strict TypeScript,
and the `@/*` alias for `src/*`.

The browser-facing application includes:

- App Router pages under `src/app/`;
- feature components under `src/components/countries/`, `home-page/`,
  `search-box/`, and `site-header/`;
- reusable UI primitives and shared controls under `src/components/ui/`;
- server-side API integration under `src/lib/banknotes-api/`;
- country filtering utilities under `src/lib/countries/`;
- local media serving through `src/app/media/[...path]/route.ts`.

Shared UI includes `ContinentFilter`, `PlaceholderPage`, `RetryButton`, and
icons. Feature-specific components remain grouped with the feature they serve.

## Server/client boundaries

API credentials are server-side only. `src/lib/banknotes-api/client.ts` reads
`BANKNOTES_API_URL` and `BANKNOTES_API_KEY`; browser code must not import that
module or receive the API key.

Pages and components should preserve existing server/client boundaries. Use
server components or route handlers for API access and secrets; keep interactive
browser behavior in explicitly client components.

## API integration

The web server calls `banknotes-api` under
`/banknotes-catalog/api/v1/...`.

Catalog requests use a five-second timeout and map non-success responses to
`ApiError`. The countries page catches failures and provides retry behavior.

`src/lib/banknotes-api/cached.ts` uses Next.js cache components with a short
catalog cache lifetime: stale and revalidate at 300 seconds, expire at 600
seconds.

## Routing and features

Current routes include:

- `/` - home page;
- `/browse/[category]` - category browsing;
- `/browse/countries` - countries and territories;
- `/browse/countries/[id]` - country detail placeholder;
- `/collection` - collection placeholder;
- `/search` - search placeholder;
- `/media/[...path]` - local media route.

Country filtering is implemented in components and `src/lib/countries/filters.ts`.
Saved filter state is synchronized through cookies.

## Media

The media route serves files from `LOCAL_MEDIA_ROOT`, resolves paths safely,
supports SVG, PNG, WebP, and JPG, and applies a one-hour public cache header.
The flag base URL is configured separately for browser-facing media URLs.

## Testing

Tests under `tests/unit/` use Node's built-in test runner. Component and App
Router behavior is tested with Vitest, jsdom, and Testing Library under
`tests/components/` and `tests/pages/`.