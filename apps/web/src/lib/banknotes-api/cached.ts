import { cacheLife } from "next/cache";

import { getCurrencies, getGeographicEntities } from "./client";

/** Short on purpose: the API already caches catalog data for an hour. */
const CATALOG_CACHE = { stale: 300, revalidate: 300, expire: 600 };

export async function getCachedGeographicEntities() {
  "use cache";
  cacheLife(CATALOG_CACHE);
  return getGeographicEntities();
}

export async function getCachedCurrencies() {
  "use cache";
  cacheLife(CATALOG_CACHE);
  return getCurrencies();
}