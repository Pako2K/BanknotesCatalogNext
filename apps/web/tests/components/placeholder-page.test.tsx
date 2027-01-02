import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { PlaceholderPage } from "@/components/ui/placeholder-page";

test("PlaceholderPage renders its destination link", () => {
  render(
    <PlaceholderPage
      eyebrow="Country"
      title="Åland"
      description="Details"
      backHref="/browse/countries"
      backLabel="Back to countries"
    />,
  );

  expect(screen.getByRole("heading", { name: "Åland" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to countries" })).toHaveAttribute(
    "href",
    "/browse/countries",
  );
});
