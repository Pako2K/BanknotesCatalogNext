import { createElement } from "react";
import { SecondaryFilters } from "./secondary-filters";
import type { Continent, EntityType, GeographicEntity } from "@/lib/banknotes-api/types";

import {
  buildCountriesHref,
  filterCountries,
  isInContinent,
  matchesQuery,
  toggleContinent,
  type CountryFilters,
} from "@/lib/countries/filters";

import { FilterCookieSync } from "./filter-cookie-sync";

import { ContinentFilter } from "@/components/ui/continent-filter/continent-filter";
import { SearchBox } from "@/components/search-box/search-box";
import { CountryList } from "./country-list";
import { CountryStats } from "./country-stats";

type CountriesViewProps = {
  continents: Continent[];
  entityTypes: EntityType[];
  entities: GeographicEntity[];
  filters: CountryFilters;
  restoredQueryString?: string;
};

export function CountriesView({
  continents,
  entityTypes,
  entities,
  filters,
  restoredQueryString,
}: CountriesViewProps) {
  const countries = filterCountries(entities, filters, entityTypes);
  // The counts follow the search, so they show where the matches are.
  const found = entities.filter((entity) => matchesQuery(entity, filters.query));

  return (
    <>
      <FilterCookieSync restoredQueryString={restoredQueryString} />
      {/* Main filter. Secondary filters go below it, inside this container. */}
      <div className="countries-filters">
        <ContinentFilter
          continents={continents}
          selectedId={filters.continent?.id}
          hrefFor={(continent) => buildCountriesHref(toggleContinent(filters, continent))}
          countFor={(continent) =>
            found.filter((entity) => isInContinent(entity, continent.id)).length
          }
        >
        <SearchBox query={filters.query ?? ""} placeholder="Search countries or codes…" />
        </ContinentFilter>
        {createElement(SecondaryFilters, { entityTypes, filters })}  
      </div>

      <div className="countries-layout">
        <section aria-labelledby="country-list-title">
          <CountryList
            countries={countries}
            entityTypes={entityTypes}
            continents={continents}
            showContinent={!filters.continent}
          />
        </section>
        <CountryStats />
      </div>
    </>
  );
}
