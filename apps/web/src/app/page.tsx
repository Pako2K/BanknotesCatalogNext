import { connection } from "next/server";
import { Suspense } from "react";

import Hero from "@/components/hero";
import Menu from "@/components/menu";
import { getCachedCurrencies, getCachedGeographicEntities } from "@/lib/banknotes-api/cached";
import { getCatalogCounts } from "@/lib/catalog-counts";

async function CatalogMenu() {
  await connection();
  const counts = await getCatalogCounts(getCachedGeographicEntities, getCachedCurrencies);
  return <Menu counts={counts} />;
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Suspense fallback={<Menu />}>
        <CatalogMenu />
      </Suspense>
    </main>
  );
}