/**
 * Countries page filters. They live in the URL (?continent=europe&q=fra).
 * To add a filter: extend CountryFilters, parseFilters, buildCountriesHref and
 * filterCountries, then add its control next to ContinentFilter.
 */
import type { Continent, GeographicEntity } from "../banknotes-api/types.ts";

export type CountryFilters = {
  continent: Continent | null;
  /** Text typed in the search box. */
  query?: string;
};

export type SearchParams = Record<string, string | string[] | undefined>;

export function parseFilters(
  params: SearchParams,
  continents: Continent[],
): CountryFilters {
  return {
    continent: continents.find((c) => c.code === params.continent) ?? null,
    query: typeof params.q === "string" ? params.q.trim() : "",
  };
}

export function buildCountriesHref({
  continent,
  query: text,
}: CountryFilters): string {
  const query = new URLSearchParams();
  if (continent) query.set("continent", continent.code);
  if (text) query.set("q", text);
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

/** Lower case without accents, so "aland" finds "Åland". */
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** True when the name or the ISO code contains the typed text. */
export function matchesQuery(entity: GeographicEntity, query = ""): boolean {
  const wanted = normalize(query.trim());
  return [entity.short_name, entity.iso_3166_1_3 ?? ""].some((value) =>
    normalize(value).includes(wanted),
  );
}

/** Returns the matching entities sorted by name. */
export function filterCountries(
  entities: GeographicEntity[],
  { continent, query }: CountryFilters,
): GeographicEntity[] {
  return entities
    .filter((entity) => !continent || isInContinent(entity, continent.id))
    .filter((entity) => matchesQuery(entity, query))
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
