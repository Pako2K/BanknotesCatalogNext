/**
 * Server-side client of the Banknote Catalog API. The API key must never reach
 * the browser: import this module only from server components or route handlers.
 */
import type { CatalogStats, Continent, EntityType, GeographicEntity } from "./types.ts";

const API_PREFIX = "/banknotes-catalog/api/v1";
const TIMEOUT_MS = 5000;

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, path: string) {
    super(`Banknotes API request to ${path} failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
  }
}

async function get<T>(path: string): Promise<T> {
  const baseUrl = process.env.BANKNOTES_API_URL;
  const apiKey = process.env.BANKNOTES_API_KEY;
  if (!baseUrl || !apiKey) {
    throw new Error("BANKNOTES_API_URL and BANKNOTES_API_KEY must be set");
  }

  const url = `${baseUrl.replace(/\/$/, "")}${API_PREFIX}${path}`;
  const response = await fetch(url, {
    headers: { "X-API-Key": apiKey },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new ApiError(response.status, path);
  return (await response.json()) as T;
}

export const getContinents = () => get<Continent[]>("/continents");

export const getEntityTypes = () => get<EntityType[]>("/geographic-entity-types");

export const getGeographicEntities = () =>
  get<GeographicEntity[]>("/geographic-entities");

export const getGeographicEntity = (id: number) =>
  get<GeographicEntity>(`/geographic-entities/${id}`);

export const getCatalogStats = () => 
  get<CatalogStats>("/stats/catalog");
