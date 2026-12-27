import assert from "node:assert/strict";
import { test } from "node:test";

import type { Continent, GeographicEntity } from "../src/lib/banknotes-api/types.ts";
import { buildCountriesHref, filterCountries, parseFilters } from "../src/lib/countries/filters.ts";

const europe: Continent = { id: 1, code: "europe", display_name: "Europe", sort_order: 5 };
const asia: Continent = { id: 2, code: "asia", display_name: "Asia", sort_order: 4 };

const entity = (
  id: number,
  short_name: string,
  primary: number,
  secondary: number | null = null,
): GeographicEntity => ({
  id,
  short_name,
  entity_type_id: 1,
  iso_3166_1_3: null,
  primary_continent_id: primary,
  secondary_continent_id: secondary,
  description: "Test entity",
});

const entities = [entity(1, "Turkey", 2, 1), entity(2, "Japan", 2), entity(3, "Åland", 1)];
const names = (list: GeographicEntity[]) => list.map((e) => e.short_name);

test("parses a known continent and ignores anything else", () => {
  assert.equal(parseFilters({ continent: "asia" }, [europe, asia]).continent, asia);
  assert.equal(parseFilters({ continent: "atlantis" }, [europe]).continent, null);
  assert.equal(parseFilters({ continent: ["europe"] }, [europe]).continent, null);
});

test("includes entities whose secondary continent matches", () => {
  assert.deepEqual(names(filterCountries(entities, { continent: europe })), ["Åland", "Turkey"]);
});

test("returns everything sorted by name without mutating the input", () => {
  assert.deepEqual(names(filterCountries(entities, { continent: null })), ["Åland", "Japan", "Turkey"]);
  assert.equal(entities[0].short_name, "Turkey");
});

test("builds the URL of a filter selection", () => {
  assert.equal(buildCountriesHref({ continent: null }), "/browse/countries");
  assert.equal(buildCountriesHref({ continent: asia }), "/browse/countries?continent=asia");
});
