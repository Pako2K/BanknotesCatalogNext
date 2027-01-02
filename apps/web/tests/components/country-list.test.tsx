import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { CountryList } from "@/components/countries/country-list";

test("CountryList renders links and media paths", () => {
  render(
    <CountryList
      countries={[
        {
          id: 1,
          short_name: "Åland",
          entity_type_id: 1,
          iso_3166_1_3: "ALA",
          primary_continent_id: 1,
          secondary_continent_id: null,
          description: "",
          valid_from: 1921,
          valid_to: null,
          flag_storage_key: "flags/ala.svg",
        },
      ]}
      continents={[
        { id: 1, code: "europe", display_name: "Europe", sort_order: 1 },
      ]}
      entityTypes={[
        {
          id: 1,
          code: "territory",
          display_name: "Territory",
          description: "",
          sort_order: 1,
        },
      ]}
      showContinent
    />,
  );

  const link = screen.getByRole("link", { name: /Åland/ });
  expect(link).toHaveAttribute("href", "/browse/countries/1");
  expect(link).toHaveTextContent("Europe");
});
