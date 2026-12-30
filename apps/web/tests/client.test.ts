import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";

import {
  ApiError,
  getContinents,
  getEntityTypes,
  getGeographicEntity,
} from "../src/lib/banknotes-api/client.ts";

beforeEach(() => {
  process.env.BANKNOTES_API_URL = "http://api.test/";
  process.env.BANKNOTES_API_KEY = "secret";
});

afterEach(() => mock.restoreAll());

test("calls the versioned endpoint with the API key", async () => {
  const fetchMock = mock.method(globalThis, "fetch", async () =>
    Response.json([]),
  );

  assert.deepEqual(await getContinents(), []);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(url, "http://api.test/banknotes-catalog/api/v1/continents");
  assert.deepEqual(init?.headers, { "X-API-Key": "secret" });
});

test("fetches entity types from the versioned endpoint", async () => {
  const fetchMock = mock.method(globalThis, "fetch", async () =>
    Response.json([]),
  );

  assert.deepEqual(await getEntityTypes(), []);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(url, "http://api.test/banknotes-catalog/api/v1/geographic-entity-types");
  assert.deepEqual(init?.headers, { "X-API-Key": "secret" });
});

test("reports the HTTP status of a failed request", async () => {
  mock.method(globalThis, "fetch", async () => new Response("", { status: 404 }));

  await assert.rejects(
    getGeographicEntity(7),
    (error) => error instanceof ApiError && error.status === 404,
  );
});

test("fails clearly when the configuration is missing", async () => {
  delete process.env.BANKNOTES_API_KEY;
  await assert.rejects(getContinents(), /must be set/);
});
