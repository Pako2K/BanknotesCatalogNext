import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { CountriesView } from "@/components/countries/countries-view";
import { RetryButton } from "@/components/retry-button";
import { getCachedEntityTypes, getCachedGeographicEntities } from "@/lib/banknotes-api/cached";
import { getContinents } from "@/lib/banknotes-api/client";
import { parseFilters, type SearchParams } from "@/lib/countries/filters";

import "./countries.css";

export const metadata: Metadata = { title: "Countries & Territories" };

async function CountriesContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await connection();
  const params = await searchParams;

  const data = await Promise.all([
    getContinents(),
    getCachedEntityTypes(),
    getCachedGeographicEntities(),
  ]).catch((error: unknown) => {
    console.error(error);
    return null;
  });

  if (!data) {
    return (
      <div className="countries-message" role="alert">
        <p>The catalog is unavailable right now.</p>
        <RetryButton />
      </div>
    );
  }

  const [continents, entityTypes, entities] = data;
  return (
    <CountriesView
      continents={continents}
      entityTypes={entityTypes}
      entities={entities}
      filters={parseFilters(params, continents, entityTypes)}
    />
  );
}

export default function CountriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <main className="countries-page">
      {/* Admin actions (e.g. "Add country") go at the right end of this header. */}
      <header className="page-banner countries-header">
        <div>
          <h1>Countries &amp; Territories</h1>
          <p>Countries, territories and monetary unions.</p>
        </div>
      </header>

      <Suspense fallback={<p className="countries-message">Loading countries…</p>}>
        <CountriesContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
