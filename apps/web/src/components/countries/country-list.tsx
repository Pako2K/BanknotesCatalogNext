"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import type { Continent, EntityType, GeographicEntity } from "@/lib/banknotes-api/types";

import "./country-list.css";

type CountryListProps = {
  countries: GeographicEntity[];
  continents: Continent[];
  entityTypes: EntityType[];
  /** Off while a continent filter already says where the countries are. */
  showContinent: boolean;
};

const MEDIA_BASE_URL = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "/media/flags").replace(
  /\/$/,
  ""
);

function formatLifespan(validFrom: number | null, validTo: number | null): string | null {
  if (validFrom === null && validTo === null) return null;
  if (validFrom !== null && validTo === null) return `${validFrom} – present`;
  if (validFrom === null && validTo !== null) return `? - ${validTo}`;
  if (validFrom === validTo) return `${validFrom}`;
  return `${validFrom} - ${validTo}`;
}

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
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [storageKey]);

  if (!storageKey || hasError) {
    return <FlagPlaceholder />;
  }

  return (
    <span className="country-row__flag" aria-hidden="true">
      <img
        ref={imgRef}
        src={`${MEDIA_BASE_URL}/${storageKey}`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
      />
    </span>
  );
}

export function CountryList({ countries, entityTypes, continents, showContinent }: CountryListProps) {
  if (countries.length === 0) {
    return <p className="countries-message">No countries match this selection.</p>;
  }

  const contNames = new Map(continents.map((c) => [c.id, c.display_name]));
  const typeNames = new Map(entityTypes.map((t) => [t.id, t.display_name]));

  return (
    <ul className="country-list">
      {countries.map((country) => {
        const continentNames = [country.primary_continent_id, country.secondary_continent_id]
          .flatMap((id) => (id === null ? [] : (contNames.get(id) ?? [])))
          .join(", ");

        const lifespan = formatLifespan(country.valid_from, country.valid_to);
        
        const entityTypeName = typeNames.get(country.entity_type_id);

        return (
          // Admin actions (edit) go inside the <li>, next to the link.
          <li key={country.id}>
            <Link className="country-row" href={`/browse/countries/${country.id}`}>
              <CountryFlag storageKey={country.flag_storage_key} />
              <span className="country-row__text">
                <span className="country-row__title">
                  <strong>{country.short_name}</strong>
                  {entityTypeName && (
                    <span className="country-row__type">{entityTypeName}</span>
                  )}
                </span>
                <span className="country-row__meta">
                  {country.iso_3166_1_3 && (
                    <span className="country-row__code">{country.iso_3166_1_3}</span>
                  )}
                  {showContinent && continentNames && (
                    <span className="country-row__continent">{continentNames}</span>
                  )}
                  {lifespan && <span className="country-row__dates">{lifespan}</span>}
                </span>
              </span>
              {/* Later fields (statistics) go here, before the arrow. */}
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
