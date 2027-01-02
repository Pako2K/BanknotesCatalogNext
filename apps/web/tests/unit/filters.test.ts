import assert from "node:assert/strict";
import { describe, test } from "node:test";

import type {
  Continent,
  EntityType,
  GeographicEntity,
} from "../../src/lib/banknotes-api/types.ts";
import {
  buildCountriesHref,
  COUNTRIES_FILTER_COOKIE,
  cookieToSearchParams,
  filterCountries,
  parseFilters,
  selectAllEntityTypes,
  toggleContinent,
  toggleEntityType,
  type CountryFilters,
} from "../../src/lib/countries/filters.ts";

const continents: Continent[] = [
  { id: 1, code: "europe", display_name: "Europe", sort_order: 1 },
  { id: 2, code: "asia", display_name: "Asia", sort_order: 2 },
];

const entityTypes: EntityType[] = [
  { id: 10, code: "state", display_name: "State", description: "", sort_order: 1 },
  { id: 20, code: "historic_state", display_name: "Historic state", description: "", sort_order: 2 },
  { id: 30, code: "territory", display_name: "Territory", description: "", sort_order: 3 },
];

const entities: GeographicEntity[] = [
  {
    id: 1,
    short_name: "Switzerland",
    entity_type_id: 10,
    iso_3166_1_3: "CHE",
    primary_continent_id: 1,
    secondary_continent_id: null,
    description: "",
    valid_from: 1848,
    valid_to: null,
  },
  {
    id: 2,
    short_name: "Austria-Hungary",
    entity_type_id: 20,
    iso_3166_1_3: null,
    primary_continent_id: 1,
    secondary_continent_id: null,
    description: "",
    valid_from: 1867,
    valid_to: 1918,
  },
  {
    id: 3,
    short_name: "Åland",
    entity_type_id: 30,
    iso_3166_1_3: "ALA",
    primary_continent_id: 1,
    secondary_continent_id: null,
    description: "",
    valid_from: 1921,
    valid_to: null,
  },
  {
    id: 4,
    short_name: "Turkey",
    entity_type_id: 10,
    iso_3166_1_3: "TUR",
    primary_continent_id: 2,
    secondary_continent_id: 1,
    description: "",
    valid_from: 1923,
    valid_to: null,
  },
];

const baseFilters = (overrides: Partial<CountryFilters> = {}): CountryFilters => ({
  continent: null,
  query: "",
  status: "all",
  entityTypeCodes: [],
  activeInYear: undefined,
  validFromMin: undefined,
  validFromMax: undefined,
  validToMin: undefined,
  validToMax: undefined,
  ...overrides,
});

describe("parseFilters & buildCountriesHref", () => {
  test("parses valid URL parameters and ignores unknown type codes", () => {
    const parsed = parseFilters(
      {
        continent: "europe",
        q: "  swi ",
        status: "current",
        type: "state,unknown_code,territory",
        year: "1914",
        fromMin: "1800",
        fromMax: "1950",
        toMin: "1900",
        toMax: "1990",
      },
      continents,
      entityTypes,
    );

    assert.equal(parsed.continent?.code, "europe");
    assert.equal(parsed.query, "swi");
    assert.equal(parsed.status, "current");
    assert.deepEqual(parsed.entityTypeCodes, ["state", "territory"]);
    assert.equal(parsed.activeInYear, 1914);
    assert.equal(parsed.validFromMin, 1800);
    assert.equal(parsed.validFromMax, 1950);
    assert.equal(parsed.validToMin, undefined);
    assert.equal(parsed.validToMax, undefined);
  });

  test("falls back safely on invalid status or non-numeric years", () => {
    const parsed = parseFilters(
      { status: "invalid", year: "abc", fromMin: "19000" },
      continents,
      entityTypes,
    );

    assert.equal(parsed.status, "all");
    assert.equal(parsed.activeInYear, undefined);
    assert.equal(parsed.validFromMin, undefined);
  });

  test("serializes active filters into a clean query string and uses ?reset=1 when empty", () => {
    const href = buildCountriesHref(
      baseFilters({
        continent: continents[0],
        query: "aus",
        status: "extinct",
        entityTypeCodes: ["historic_state"],
        activeInYear: 1914,
      }),
    );

    assert.equal(
      href,
      "/browse/countries?continent=europe&q=aus&status=extinct&type=historic_state&year=1914",
    );
    assert.equal(buildCountriesHref(baseFilters()), "/browse/countries?reset=1");
  });
});

describe("filterCountries", () => {
  test("filters by continent (including secondary continent) and sorts alphabetically", () => {
    const result = filterCountries(
      entities,
      baseFilters({ continent: continents[0] }),
      entityTypes,
    );
    assert.deepEqual(
      result.map((e) => e.short_name),
      ["Åland", "Austria-Hungary", "Switzerland", "Turkey"],
    );
  });

  test("matches accent-insensitive names and ISO codes", () => {
    const byName = filterCountries(entities, baseFilters({ query: "aland" }), entityTypes);
    assert.deepEqual(byName.map((e) => e.id), [3]);

    const byIso = filterCountries(entities, baseFilters({ query: "che" }), entityTypes);
    assert.deepEqual(byIso.map((e) => e.id), [1]);
  });

  test("filters by current vs extinct status", () => {
    const current = filterCountries(entities, baseFilters({ status: "current" }), entityTypes);
    assert.deepEqual(current.map((e) => e.id), [3, 1, 4]);

    const extinct = filterCountries(entities, baseFilters({ status: "extinct" }), entityTypes);
    assert.deepEqual(extinct.map((e) => e.id), [2]);
  });

  test("filters by selected territory types", () => {
    const result = filterCountries(
      entities,
      baseFilters({ entityTypeCodes: ["historic_state", "territory"] }),
      entityTypes,
    );
    assert.deepEqual(result.map((e) => e.id), [3, 2]);
  });

  test("filters by activeInYear point-in-time", () => {
    const in1914 = filterCountries(entities, baseFilters({ activeInYear: 1914 }), entityTypes);
    assert.deepEqual(in1914.map((e) => e.short_name), ["Austria-Hungary", "Switzerland"]);

    const in1922 = filterCountries(entities, baseFilters({ activeInYear: 1922 }), entityTypes);
    assert.deepEqual(in1922.map((e) => e.short_name), ["Åland", "Switzerland"]);
  });

  test("filters by valid_from and valid_to ranges", () => {
    const created1920s = filterCountries(
      entities,
      baseFilters({ validFromMin: 1920, validFromMax: 1925 }),
      entityTypes,
    );
    assert.deepEqual(created1920s.map((e) => e.short_name), ["Åland", "Turkey"]);

    const endedBefore1920 = filterCountries(
      entities,
      baseFilters({ validToMax: 1919 }),
      entityTypes,
    );
    assert.deepEqual(endedBefore1920.map((e) => e.short_name), ["Austria-Hungary"]);
  });

  test("rejects range bounds for entities with missing lifespan values", () => {
    const entity = { ...entities[0], valid_from: null, valid_to: null };
    const result = filterCountries(
      [entity],
      baseFilters({
        validFromMin: 1900,
        validFromMax: 1950,
        validToMin: 1900,
        validToMax: 1950,
      }),
      entityTypes,
    );

    assert.deepEqual(result, []);
  });

  test("rejects end-year bounds for entities without an end year", () => {
    const entity = { ...entities[0], valid_to: null };
    const result = filterCountries(
      [entity],
      baseFilters({
        validToMin: 1900,
        validToMax: 1950,
      }),
      entityTypes,
    );

    assert.deepEqual(result, []);
  });
});

describe("filter toggle helpers", () => {
  test("toggleContinent selects and clears", () => {
    const selected = toggleContinent(baseFilters(), continents[0]);
    assert.equal(selected.continent?.id, 1);

    const cleared = toggleContinent(selected, continents[0]);
    assert.equal(cleared.continent, null);
  });

  test("toggleEntityType toggles codes and normalizes back to All when every code is picked", () => {
    const allCodes = entityTypes.map((t) => t.code);
    let state = toggleEntityType(baseFilters(), "state", allCodes);
    assert.deepEqual(state.entityTypeCodes, ["state"]);

    state = toggleEntityType(state, "historic_state", allCodes);
    assert.deepEqual(state.entityTypeCodes, ["state", "historic_state"]);

    // Selecting the 3rd (last) type normalizes back to [] ("All")
    state = toggleEntityType(state, "territory", allCodes);
    assert.deepEqual(state.entityTypeCodes, []);

    state = toggleEntityType(baseFilters({ entityTypeCodes: ["state"] }), "territory", allCodes);
    assert.deepEqual(selectAllEntityTypes(state).entityTypeCodes, []);
  });
});

describe("cookieToSearchParams & cookie persistence round-trip", () => {
  test("exports expected cookie key and handles empty/undefined values", () => {
    assert.equal(COUNTRIES_FILTER_COOKIE, "countries_filters");
    assert.deepEqual(cookieToSearchParams(undefined), {});
    assert.deepEqual(cookieToSearchParams(""), {});
  });

  test("parses encoded cookie query strings back into SearchParams", () => {
    const parsed = cookieToSearchParams(
      "continent=asia&q=%C3%85land+Islands&status=extinct&type=state%2Cterritory&year=-500",
    );
    assert.deepEqual(parsed, {
      continent: "asia",
      q: "Åland Islands",
      status: "extinct",
      type: "state,territory",
      year: "-500",
    });
  });

  test("round-trips buildCountriesHref -> cookieToSearchParams -> parseFilters", () => {
    const original = baseFilters({
      continent: continents[1],
      query: "turkey",
      status: "extinct",
      entityTypeCodes: ["state", "territory"],
      activeInYear: 1923,
      validFromMin: 1900,
      validFromMax: 1930,
      validToMin: 1940,
      validToMax: 1950,
    });

    const href = buildCountriesHref(original);
    const rawQuery = href.split("?")[1];
    const restored = parseFilters(
      cookieToSearchParams(rawQuery),
      continents,
      entityTypes,
    );

    assert.deepEqual(restored, original);
  });

  test("restores empty filters cleanly when ?reset=1 is parsed", () => {
    const href = buildCountriesHref(baseFilters());
    const rawQuery = href.split("?")[1];
    const restored = parseFilters(
      cookieToSearchParams(rawQuery),
      continents,
      entityTypes,
    );

    assert.deepEqual(restored, baseFilters());
  });
});
