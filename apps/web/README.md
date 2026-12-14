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
