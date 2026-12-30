This is the Next.js web application for the Banknotes Catalog.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

The home page currently provides the main catalog navigation, search
destination, and collection-summary destination. Catalog data and search
behavior are planned for later iterations.

The header includes a login entry. It uses a labeled button on larger screens
and a compact icon button on mobile so the existing catalog navigation keeps
its two-row layout. Below 450 px, the brand icon is hidden so the login control
stays aligned with the title. Below 1240 px, the header uses a two-row layout
that keeps the login control aligned with the title. “My collection” is shown
as disabled until authentication is available, in both the header and
home-page card grid.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Banknotes API connection

The Countries pages read from `banknotes-api`. Start the API, copy
`.env.example` to `.env.local` and set the URL and the API's `INTERNAL_API_KEY`.
The key is used only on the server.

## Catalog data and errors

The country list and catalog stats are cached on the web server for 5 minutes
(10 at most). The API caches them for an hour, so direct database changes can
take about 1 hour 10 minutes to appear. If a list cannot be loaded, the home cards 
show no badges and navigation keeps working. The Countries page offers Retry.

## Countries page

`/browse/countries` lists geographic entities and filters them by continent
(`?continent=<code>`). Entities with two continents appear under both.
The continent filter in `src/components/continent-filter/` is shared, for reuse
by other pages. `/browse/countries/[id]` is a placeholder for the country details.
See `src/lib/countries/filters.ts` for how to add filters.

## Country flags

The API returns `flag_storage_key` for each entity. The browser loads
`/media/flags/<key>`, served by `src/app/media/[...path]/route.ts`. A placeholder
appears when the key or the file is missing.

| Variable | Default | Purpose |
| --- | --- | --- |
| `LOCAL_MEDIA_ROOT` | `media` (relative to `apps/web`) | Folder the media route reads. Use `../../media`. |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | `/media/flags` | Base URL of flag images; set before building. |

Media files are public (no login or API key) and cached for one hour.
Supported types: SVG, PNG, WebP and JPG.

## Tests

`npm test` runs the unit tests in `tests/` with Node's built-in runner (Node 22.18 or later).
