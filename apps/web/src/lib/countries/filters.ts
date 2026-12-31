/**
 * Countries page filters. They live in the URL
 * (?continent=europe&q=fra&status=extinct&type=state&year=1914).
 */
import type {
  Continent,
  EntityType,
  GeographicEntity,
} from "../banknotes-api/types.ts";

export type EntityStatus = "all" | "current" | "extinct";

export type CountryFilters = {
  continent: Continent | null;
  /** Text typed in the search box. */
  query?: string;
  /** Lifecycle status filter: all, current (valid_to is null), or extinct (valid_to is set). */
  status: EntityStatus;
  /** Selected territory type codes (empty array = all types). */
  entityTypeCodes: string[];
  /** Point-in-time filter: entity existed during this year. */
  activeInYear?: number;
  /** Foundation year range (valid_from). */
  validFromMin?: number;
  validFromMax?: number;
  /** Dissolution/end year range (valid_to). */
  validToMin?: number;
  validToMax?: number;
};

export type SearchParams = Record<string, string | string[] | undefined>;

function parseStatus(raw: string | string[] | undefined): EntityStatus {
  if (raw === "current" || raw === "extinct") return raw;
  return "all";
}

function parseTypeCodes(
  raw: string | string[] | undefined,
  validCodes?: Set<string>,
): string[] {
  if (!raw) return [];
  const items = Array.isArray(raw) ? raw : raw.split(",");
  const cleaned = items.map((s) => s.trim()).filter(Boolean);
  const unique = Array.from(new Set(cleaned));
  return validCodes ? unique.filter((code) => validCodes.has(code)) : unique;
}

function parseYear(raw: string | string[] | undefined): number | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!/^-?\d{1,4}$/.test(trimmed)) return undefined;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function parseFilters(
  params: SearchParams,
  continents: Continent[],
  entityTypes?: EntityType[],
): CountryFilters {
  const validCodes = entityTypes
    ? new Set(entityTypes.map((t) => t.code))
    : undefined;
  const status = parseStatus(params.status);

  return {
    continent: continents.find((c) => c.code === params.continent) ?? null,
    query: typeof params.q === "string" ? params.q.trim() : "",
    status,
    entityTypeCodes: parseTypeCodes(params.type, validCodes),
    activeInYear: parseYear(params.year),
    validFromMin: parseYear(params.fromMin),
    validFromMax: parseYear(params.fromMax),
    validToMin: status === "current" ? undefined : parseYear(params.toMin),
    validToMax: status === "current" ? undefined : parseYear(params.toMax),
  };
}

export function buildCountriesHref({
  continent,
  query: text,
  status,
  entityTypeCodes,
  activeInYear,
  validFromMin,
  validFromMax,
  validToMin,
  validToMax,
}: CountryFilters): string {
  const query = new URLSearchParams();
  if (continent) query.set("continent", continent.code);
  if (text) query.set("q", text);
  if (status && status !== "all") query.set("status", status);
  if (entityTypeCodes && entityTypeCodes.length > 0) {
    query.set("type", entityTypeCodes.join(","));
  }
  if (activeInYear != null) query.set("year", String(activeInYear));
  if (validFromMin != null) query.set("fromMin", String(validFromMin));
  if (validFromMax != null) query.set("fromMax", String(validFromMax));
  if (validToMin != null) query.set("toMin", String(validToMin));
  if (validToMax != null) query.set("toMax", String(validToMax));

  const search = query.toString();
  return search ? `/browse/countries?${search}` : "/browse/countries?reset=1";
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
export function matchesQuery(entity:GeographicEntity,query=""): boolean {
  const wanted = normalize(query.trim());
  if (!wanted) return true;
  return [entity.short_name, entity.iso_3166_1_3 ?? ""].some((value) =>
    normalize(value).includes(wanted),
  );
}

export function matchesStatus(
  entity: GeographicEntity,
  status: EntityStatus,
): boolean {
  if (status === "current") return entity.valid_to == null;
  if (status === "extinct") return entity.valid_to != null;
  return true;
}

export function matchesLifespan(
  entity: GeographicEntity,
  filters: CountryFilters,
): boolean {
  const { activeInYear, validFromMin, validFromMax, validToMin, validToMax } = filters;

  if (activeInYear != null) {
    const start = entity.valid_from ?? Number.NEGATIVE_INFINITY;
    const end = entity.valid_to ?? Number.POSITIVE_INFINITY;
    return activeInYear >= start && end >= activeInYear;
  }

  if (validFromMin != null) {
    if (entity.valid_from == null || !(entity.valid_from >= validFromMin)) {
      return false;
    }
  }
  if (validFromMax != null) {
    if (entity.valid_from == null || !(validFromMax >= entity.valid_from)) {
      return false;
    }
  }
  if (validToMin != null) {
    if (entity.valid_to == null || !(entity.valid_to >= validToMin)) {
      return false;
    }
  }
  if (validToMax != null) {
    if (entity.valid_to == null || !(validToMax >= entity.valid_to)) {
      return false;
    }
  }

  return true;
}

/** Returns the matching entities sorted by name. */
export function filterCountries(
  entities: GeographicEntity[],
  filters: CountryFilters,
  entityTypes: EntityType[] = [],
): GeographicEntity[] {
  const { continent, query, status, entityTypeCodes } = filters;

  const allowedTypeIds =
    entityTypeCodes.length > 0
      ? new Set(
          entityTypes
            .filter((t) => entityTypeCodes.includes(t.code))
            .map((t) => t.id),
        )
      : null;

  return entities
    .filter((entity) => !continent || isInContinent(entity, continent.id))
    .filter((entity) => matchesQuery(entity, query))
    .filter((entity) => matchesStatus(entity, status))
    .filter((entity) => !allowedTypeIds || allowedTypeIds.has(entity.entity_type_id))
    .filter((entity) => matchesLifespan(entity, filters))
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

/** Selects "All" territory types (empty array in URL = all selected). */
export function selectAllEntityTypes(filters: CountryFilters): CountryFilters {
  return { ...filters, entityTypeCodes: [] };
}

/** Toggles a territory type code in or out of the active selection. */
export function toggleEntityType(
  filters: CountryFilters,
  code: string,
  allCodes: string[] = [],
): CountryFilters {
  const exists = filters.entityTypeCodes.includes(code);
  const next = exists
    ? filters.entityTypeCodes.filter((c) => c !== code)
    : [...filters.entityTypeCodes, code];

    if (allCodes.length > 0 && next.length === allCodes.length) {
    return { ...filters, entityTypeCodes: [] };
  }
  return { ...filters, entityTypeCodes: next };
}


export const COUNTRIES_FILTER_COOKIE = "countries_filters";

/** Converts a saved cookie query string back into SearchParams. */
export function cookieToSearchParams(rawCookie: string | undefined): SearchParams {
  if (!rawCookie) return {};
  const urlParams = new URLSearchParams(rawCookie);
  const result: SearchParams = {};
  urlParams.forEach((value, key) => {
    result[key] = value;
  });
  return result;
}
