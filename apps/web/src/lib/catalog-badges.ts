import type { CatalogStats } from "./banknotes-api/types.ts";

/** Badge text of the home cards, keyed by the card's link. */
export type CatalogBadges = Partial<Record<string, string>>;

export function toCatalogBadges(stats: CatalogStats): CatalogBadges {
  return {
    "/browse/countries": `${stats.total_geographic_entities} Entities`,
    "/browse/currencies": `${stats.total_currencies} Currencies`,
    "/browse/denominations": `${stats.total_denominations} Values`,
    "/browse/issue-years":
      stats.oldest_issue_year === null ? undefined : `${stats.oldest_issue_year}–Present`,
    "/search": `${stats.total_variants} Variants`,
  };
}

/** A failed request leaves the cards without badges. */
export const getCatalogBadges = (load: () => Promise<CatalogStats>) =>
  load().then(toCatalogBadges, (error: unknown): CatalogBadges => {
    console.error(error);
    return {};
  });