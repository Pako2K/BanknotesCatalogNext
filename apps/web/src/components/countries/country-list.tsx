import Link from "next/link";

import type { Continent, GeographicEntity } from "@/lib/banknotes-api/types";

type CountryListProps = {
  countries: GeographicEntity[];
  continents: Continent[];
};

/** Stands in for the flag until the catalog provides flag images. */
function FlagPlaceholder() {
  return (
    <span className="country-row__flag" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 21V4M5 5h12l-2.5 4L17 13H5" />
      </svg>
    </span>
  );
}

export function CountryList({ countries, continents }: CountryListProps) {
  if (countries.length === 0) {
    return <p className="countries-message">No countries in this selection yet.</p>;
  }

  const byId = new Map(continents.map((c) => [c.id, c]));

  return (
    <ul className="country-list">
      {countries.map((country) => {
        const own = [country.primary_continent_id, country.secondary_continent_id]
          .flatMap((id) => (id === null ? [] : (byId.get(id) ?? [])));

        return (
          // Admin actions (edit) go inside the <li>, next to the link.
          <li key={country.id} data-continent={own[0]?.code}>
            <Link className="country-row" href={`/browse/countries/${country.id}`}>
              <FlagPlaceholder />
              <span className="country-row__text">
                <strong>{country.short_name}</strong>
                <span className="country-row__meta">
                  {country.iso_3166_1_3 && (
                    <span className="country-row__code">{country.iso_3166_1_3}</span>
                  )}
                  {own.map((continent) => (
                    <span
                      className="country-row__continent"
                      data-continent={continent.code}
                      key={continent.id}
                    >
                      {continent.display_name}
                    </span>
                  ))}
                </span>
              </span>
              {/* Later fields (type, dates) go here, before the arrow. */}
              <span className="country-row__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
