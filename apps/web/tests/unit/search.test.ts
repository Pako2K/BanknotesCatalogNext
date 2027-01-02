import assert from "node:assert/strict";
import { test } from "node:test";

import type { GeographicEntity } from "../../src/lib/banknotes-api/types.ts";
import { buildCountriesHref, matchesQuery, parseFilters } from "../../src/lib/countries/filters.ts";

const entity: GeographicEntity = {
  id: 1,
  short_name: "Åland",
  entity_type_id: 1,
  iso_3166_1_3: "ALA",
  primary_continent_id: 1,
  secondary_continent_id: null,
  description: "Test entity",
  valid_from: null,
  valid_to: null,
};

test("matches the name or the ISO code, ignoring case and accents", () => {
  assert.equal(matchesQuery(entity, "alan"), true);
  assert.equal(matchesQuery(entity, "ala"), true);
  assert.equal(matchesQuery(entity, ""), true);
  assert.equal(matchesQuery(entity, "spain"), false);
});

test("reads the search from the URL and keeps it in links", () => {
  assert.equal(parseFilters({ q: " fra " }, []).query, "fra");
  assert.equal(
    buildCountriesHref({
      continent: null,
      query: "fra",
      status: "all",
      entityTypeCodes: [],
    }),
    "/browse/countries?q=fra",
  );
});
