import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const replace = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/browse/countries",
  useRouter: () => ({ replace }),
}));

import { SearchBox } from "@/components/search-box/search-box";

beforeEach(() => {
  replace.mockReset();
});

afterEach(() => {
  vi.useRealTimers();
});

test("SearchBox debounces URL updates", () => {
  vi.useFakeTimers();
  render(<SearchBox query="" placeholder="Search countries or codes…" />);

  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "  aland  " },
  });

  expect(replace).not.toHaveBeenCalled();
  vi.advanceTimersByTime(299);
  expect(replace).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);

  expect(replace).toHaveBeenCalledWith("/browse/countries?q=aland", {
    scroll: false,
  });
});
