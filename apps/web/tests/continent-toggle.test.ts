import assert from "node:assert/strict";
import { test } from "node:test";

import type { Continent } from "../src/lib/banknotes-api/types.ts";
import { toggleContinent } from "../src/lib/countries/filters.ts";

const europe: Continent = { id: 1, code: "europe", display_name: "Europe", sort_order: 5 };
const asia: Continent = { id: 2, code: "asia", display_name: "Asia", sort_order: 4 };

test("selects a continent, and clears it when selected again", () => {
  assert.equal(toggleContinent({ continent: null }, europe).continent, europe);
  assert.equal(toggleContinent({ continent: asia }, europe).continent, europe);
  assert.equal(toggleContinent({ continent: europe }, europe).continent, null);
});
