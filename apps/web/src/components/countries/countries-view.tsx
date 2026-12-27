import Link from "next/link";

import type { Continent, GeographicEntity } from "@/lib/banknotes-api/types";
import {
  buildCountriesHref,
  filterCountries,
  isInContinent,
  matchesQuery,
  toggleContinent,
  type CountryFilters,
} from "@/lib/countries/filters";

import { ContinentFilter } from "@/components/continent-filter/continent-filter";
import { SearchBox } from "@/components/search-box/search-box";
import { CountryList } from "./country-list";
import { CountryStats } from "./country-stats";

type CountriesViewProps = {
  continents: Continent[];
  entities: GeographicEntity[];
  filters: CountryFilters;
};

export function CountriesView({ continents, entities, filters }: CountriesViewProps) {
  const countries = filterCountries(entities, filters);
  // The counts follow the search, so they show where the matches are.
  const found = entities.filter((entity) => matchesQuery(entity, filters.query));

  return (
    <>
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
      </div>

      <div className="countries-layout">
        <section aria-labelledby="country-list-title">
          <div className="countries-results">
            <h2 id="country-list-title">
              {countries.length} {countries.length === 1 ? "entry" : "entries"}
              {filters.continent && ` in ${filters.continent.display_name}`}
            </h2>
            {filters.continent && (
              <Link href={buildCountriesHref({ ...filters, continent: null })} scroll={false}>
                Show all
              </Link>
            )}
          </div>
          <CountryList countries={countries} continents={continents} />
        </section>
        <CountryStats />
      </div>
    </>
  );
}
