import type { Metadata } from "next";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";

import { CountriesView } from "@/components/countries/countries-view";
import { RetryButton } from "@/components/ui/retry-button";
import { getCachedEntityTypes, getCachedGeographicEntities } from "@/lib/banknotes-api/cached";
import { getContinents } from "@/lib/banknotes-api/client";
import {
  COUNTRIES_FILTER_COOKIE,
  cookieToSearchParams,
  parseFilters,
  type SearchParams,
} from "@/lib/countries/filters";

import "./countries.css";

export const metadata: Metadata = { title: "Countries & Territories" };

export async function CountriesContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await connection();
  const params = await searchParams;
  const cookieStore = await cookies();

  const hasUrlParams = Object.keys(params).length > 0;
  const isReset = params.reset === "1";

  // Extract raw saved cookie only when landing on a clean /browse/countries URL
  const savedCookie =
    !isReset && !hasUrlParams
      ? decodeURIComponent(cookieStore.get(COUNTRIES_FILTER_COOKIE)?.value ?? "")
      : undefined;

  const effectiveParams: SearchParams = isReset
    ? {}
    : hasUrlParams
      ? params
      : cookieToSearchParams(savedCookie);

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
      filters={parseFilters(effectiveParams, continents, entityTypes)}
      restoredQueryString={savedCookie || undefined}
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
