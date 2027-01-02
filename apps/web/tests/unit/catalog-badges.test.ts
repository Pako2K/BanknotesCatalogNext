import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { getCatalogBadges, toCatalogBadges } from "../../src/lib/catalog-badges.ts";

const stats = {
  total_geographic_entities: 78,
  total_currencies: 150,
  total_series: 150,
  total_denominations: 10,
  total_types: 500,
  total_variants: 1000,
  total_issue_years: 70,
  oldest_issue_year: 1945,
};

test("builds the badges from the stats", () => {
  const badges = toCatalogBadges(stats);
  assert.equal(badges["/browse/issue-years"], "1945–Present");
  assert.equal(badges["/search"], "1000 Variants");
});

test("leaves out the year range of an empty catalog", () => {
  const badges = toCatalogBadges({ ...stats, oldest_issue_year: null });
  assert.equal(badges["/browse/issue-years"], undefined);
});

test("returns no badges when the request fails", async () => {
  mock.method(console, "error", () => {});
  const badges = await getCatalogBadges(async () => {
    throw new Error("down");
  });
  assert.deepEqual(badges, {});
  mock.restoreAll();
});