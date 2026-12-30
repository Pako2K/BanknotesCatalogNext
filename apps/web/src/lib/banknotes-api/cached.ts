import { cacheLife } from "next/cache";

import { getCatalogStats, getEntityTypes, getGeographicEntities } from "./client";

/** Short on purpose: the API already caches catalog data for an hour. */
const CATALOG_CACHE = { stale: 300, revalidate: 300, expire: 600 };

export async function getCachedEntityTypes() {
  "use cache";
  cacheLife(CATALOG_CACHE);
  return getEntityTypes();
}

export async function getCachedGeographicEntities() {
  "use cache";
  cacheLife(CATALOG_CACHE);
  return getGeographicEntities();
}

export async function getCachedCatalogStats() {
  "use cache";
  cacheLife(CATALOG_CACHE);
  return getCatalogStats();
}