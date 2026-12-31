import { connection } from "next/server";
import { Suspense } from "react";

import Hero from "@/components/home-page/hero";
import Menu from "@/components/site-header/menu";
import { getCachedCatalogStats } from "@/lib/banknotes-api/cached";
import { getCatalogBadges } from "@/lib/catalog-badges";

async function CatalogMenu() {
  await connection();
  const badges = await getCatalogBadges(getCachedCatalogStats);
  return <Menu badges={badges} />;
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