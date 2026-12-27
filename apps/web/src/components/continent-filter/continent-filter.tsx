import Link from "next/link";

import type { Continent } from "@/lib/banknotes-api/types";

import "./continent-filter.css";

type ContinentFilterProps = {
  continents: Continent[];
  selectedId?: number;
  /** Where a continent leads; each page decides how selecting it works. */
  hrefFor: (continent: Continent) => string;
  /** Optional figure shown large on each tile. */
  countFor?: (continent: Continent) => number;
};

/** Continent navigation shared by the catalog pages. */
export function ContinentFilter({
  continents,
  selectedId,
  hrefFor,
  countFor,
}: ContinentFilterProps) {
  return (
    <nav className="continent-filter" aria-label="Filter by continent">
      <ul>
        {continents.map((continent) => (
          <li key={continent.id} data-continent={continent.code}>
            <Link
              className="continent-filter__tile"
              href={hrefFor(continent)}
              aria-current={continent.id === selectedId ? "true" : undefined}
              scroll={false}
            >
              <span className="continent-filter__name">{continent.display_name}</span>
              {countFor && (
                <span className="continent-filter__count">{countFor(continent)}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
