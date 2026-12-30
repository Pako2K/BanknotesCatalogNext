"use client";

import { useState } from "react";
import Link from "next/link";

import type { Continent, GeographicEntity } from "@/lib/banknotes-api/types";

import "./country-list.css";

type CountryListProps = {
  countries: GeographicEntity[];
  continents: Continent[];
  /** Off while a continent filter already says where the countries are. */
  showContinent: boolean;
};

const MEDIA_BASE_URL = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "/media/flags").replace(
  /\/$/,
  ""
);

function FlagPlaceholder() {
  return (
    <span className="country-row__flag country-row__flag--placeholder" aria-hidden="true">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 21V4M5 5h12l-2.5 4L17 13H5" />
      </svg>
    </span>
  );
}

function CountryFlag({ storageKey }: { storageKey?: string | null }) {
  const [hasError, setHasError] = useState(false);

  if (!storageKey || hasError) {
    return <FlagPlaceholder />;
  }

  return (
    <span className="country-row__flag" aria-hidden="true">
      <img
        src={`${MEDIA_BASE_URL}/${storageKey}`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
      />
    </span>
  );
}

export function CountryList({ countries, continents, showContinent }: CountryListProps) {
  if (countries.length === 0) {
    return <p className="countries-message">No countries match this selection.</p>;
  }

  const names = new Map(continents.map((c) => [c.id, c.display_name]));

  return (
    <ul className="country-list">
      {countries.map((country) => {
        const continentNames = [country.primary_continent_id, country.secondary_continent_id]
          .flatMap((id) => (id === null ? [] : (names.get(id) ?? [])))
          .join(", ");

        return (
          // Admin actions (edit) go inside the <li>, next to the link.
          <li key={country.id}>
            <Link className="country-row" href={`/browse/countries/${country.id}`}>
              <CountryFlag storageKey={country.flag_storage_key} />
              <span className="country-row__text">
                <strong>{country.short_name}</strong>
                <span className="country-row__meta">
                  {country.iso_3166_1_3 && (
                    <span className="country-row__code">{country.iso_3166_1_3}</span>
                  )}
                  {showContinent && continentNames && (
                    <span className="country-row__continent">{continentNames}</span>
                  )}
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
