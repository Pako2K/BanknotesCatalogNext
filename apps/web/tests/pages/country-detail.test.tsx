import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

const { notFound, getGeographicEntity, connection } = vi.hoisted(() => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  getGeographicEntity: vi.fn(),
  connection: vi.fn(async () => {}),
}));

vi.mock("next/navigation", () => ({
  notFound,
}));
vi.mock("next/server", () => ({
  connection,
}));
vi.mock("@/lib/banknotes-api/client", () => ({
  ApiError: class ApiError extends Error {
    status: number;
    constructor(status: number) {
      super("API error");
      this.status = status;
    }
  },
  getGeographicEntity,
}));

import { CountryContent } from "@/app/browse/countries/[id]/page";
import SearchPage from "@/app/search/page";
import CollectionPage from "@/app/collection/page";

beforeEach(() => {
  notFound.mockClear();
  getGeographicEntity.mockReset();
  connection.mockClear();
});

describe("App Router pages", () => {
  test("search and collection pages render placeholder destinations", () => {
    const { rerender } = render(<SearchPage />);
    expect(screen.getByRole("heading", { name: "Choose multiple filters" })).toBeInTheDocument();

    rerender(<CollectionPage />);
    expect(screen.getByRole("heading", { name: "Collection summary" })).toBeInTheDocument();
  });

  test("country detail renders the fetched country and back link", async () => {
    getGeographicEntity.mockResolvedValue({
      id: 7,
      short_name: "Åland",
    });

    const element = await CountryContent({
      params: Promise.resolve({ id: "7" }),
    });
    render(element);

    expect(getGeographicEntity).toHaveBeenCalledWith(7);
    expect(screen.getByRole("heading", { name: "Åland" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to countries" })).toHaveAttribute(
      "href",
      "/browse/countries",
    );
  });

  test("country detail rejects non-numeric ids", async () => {
    await expect(
      CountryContent({ params: Promise.resolve({ id: "not-a-number" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalledOnce();
  });

  test("country detail maps API 404 responses to notFound", async () => {
    const { ApiError } = await import("@/lib/banknotes-api/client");
    getGeographicEntity.mockRejectedValue(new ApiError(404, "/country"));

    await expect(
      CountryContent({ params: Promise.resolve({ id: "404" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalledOnce();
  });
});
