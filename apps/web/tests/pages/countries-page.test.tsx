import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

const {
  cookies,
  connection,
  getContinents,
  getCachedEntityTypes,
  getCachedGeographicEntities,
} = vi.hoisted(() => ({
  cookies: vi.fn(),
  connection: vi.fn(async () => {}),
  getContinents: vi.fn(),
  getCachedEntityTypes: vi.fn(),
  getCachedGeographicEntities: vi.fn(),
}));

vi.mock("next/headers", () => ({ cookies }));
vi.mock("next/server", () => ({ connection }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));
vi.mock("@/lib/banknotes-api/client", () => ({ getContinents }));
vi.mock("@/lib/banknotes-api/cached", () => ({
  getCachedEntityTypes,
  getCachedGeographicEntities,
}));

import { CountriesContent } from "@/app/browse/countries/page";

beforeEach(() => {
  cookies.mockReset();
  connection.mockClear();
  getContinents.mockReset();
  getCachedEntityTypes.mockReset();
  getCachedGeographicEntities.mockReset();
  cookies.mockResolvedValue({
    get: () => undefined,
  });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("countries page", () => {
  test("renders retry UI when the catalog API fails", async () => {
    getContinents.mockRejectedValue(new Error("API unavailable"));
    getCachedEntityTypes.mockResolvedValue([]);
    getCachedGeographicEntities.mockResolvedValue([]);

    const element = await CountriesContent({
      searchParams: Promise.resolve({}),
    });
    render(element);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "The catalog is unavailable right now.",
    );
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });
});
