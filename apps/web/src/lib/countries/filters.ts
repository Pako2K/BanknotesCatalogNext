/**
 * Countries page filters. They live in the URL (?continent=europe).
 * To add a filter: extend CountryFilters, parseFilters, buildCountriesHref and
 * filterCountries, then add its control next to ContinentFilter.
 */
import type { Continent, GeographicEntity } from "../banknotes-api/types.ts";

export type CountryFilters = {
  continent: Continent | null;
};

export type SearchParams = Record<string, string | string[] | undefined>;

export function parseFilters(
  params: SearchParams,
  continents: Continent[],
): CountryFilters {
  return {
    continent: continents.find((c) => c.code === params.continent) ?? null,
  };
}

export function buildCountriesHref({ continent }: CountryFilters): string {
  const query = new URLSearchParams();
  if (continent) query.set("continent", continent.code);
  const search = query.toString();
  return search ? `/browse/countries?${search}` : "/browse/countries";
}

export function isInContinent(
  entity: GeographicEntity,
  continentId: number,
): boolean {
  return (
    entity.primary_continent_id === continentId ||
    entity.secondary_continent_id === continentId
  );
}

/** Returns the matching entities sorted by name. */
export function filterCountries(
  entities: GeographicEntity[],
  { continent }: CountryFilters,
): GeographicEntity[] {
  return entities
    .filter((entity) => !continent || isInContinent(entity, continent.id))
    .sort((a, b) => a.short_name.localeCompare(b.short_name, "en"));
}

/** Selecting the active continent again clears it, which shows everything. */
export function toggleContinent(
  filters: CountryFilters,
  continent: Continent,
): CountryFilters {
  const selected = filters.continent?.id === continent.id;
  return { ...filters, continent: selected ? null : continent };
}
