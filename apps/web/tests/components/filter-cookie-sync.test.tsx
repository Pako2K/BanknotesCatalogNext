import { render } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

const replace = vi.fn();

let searchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  usePathname: () => "/browse/countries",
  useRouter: () => ({ replace }),
  useSearchParams: () => searchParams,
}));

import { FilterCookieSync } from "@/components/countries/filter-cookie-sync";

beforeEach(() => {
  replace.mockReset();
  searchParams = new URLSearchParams();
  document.cookie = "countries_filters=; path=/; max-age=0";
});

describe("FilterCookieSync", () => {
  test("restores a cookie query", () => {
    render(<FilterCookieSync restoredQueryString="continent=asia&q=turkey" />);

    expect(replace).toHaveBeenCalledWith(
      "/browse/countries?continent=asia&q=turkey",
      { scroll: false },
    );
  });

  test("saves active filters", () => {
    searchParams = new URLSearchParams("continent=europe");

    render(<FilterCookieSync />);

    expect(document.cookie).toContain("countries_filters=continent%3Deurope");
  });

  test("clears a reset cookie and URL", () => {
    document.cookie = "countries_filters=continent%3Deurope; path=/";
    searchParams = new URLSearchParams("reset=1");

    render(<FilterCookieSync />);

    expect(document.cookie).not.toContain("countries_filters=continent");
    expect(replace).toHaveBeenCalledWith("/browse/countries", { scroll: false });
  });
});
