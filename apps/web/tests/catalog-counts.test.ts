import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { getCatalogCounts } from "../src/lib/catalog-counts.ts";

test("counts each list and leaves out the one that fails", async () => {
  mock.method(console, "error", () => {});

  const counts = await getCatalogCounts(
    async () => [1, 2],
    async () => {
      throw new Error("down");
    },
  );

  assert.deepEqual(counts, { countries: 2, currencies: undefined });
  mock.restoreAll();
});