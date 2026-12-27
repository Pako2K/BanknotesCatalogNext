import Link from "next/link";
import type { ReactNode } from "react";

import type { Continent } from "@/lib/banknotes-api/types";

import "./continent-filter.css";

type ContinentFilterProps = {
  continents: Continent[];
  selectedId?: number;
  /** Where a continent leads; each page decides how selecting it works. */
  hrefFor: (continent: Continent) => string;
  /** Optional figure shown after each name. */
  countFor?: (continent: Continent) => number;
  /** Extra control at the end of the bar, such as a search box. */
  children?: ReactNode;
};

/** Continent navigation shared by the catalog pages. */
export function ContinentFilter({
  continents,
  selectedId,
  hrefFor,
  countFor,
  children,
}: ContinentFilterProps) {
  return (
    <div className="continent-filter">
      <nav aria-label="Filter by continent">
        <ul>
          {continents.map((continent) => (
            <li key={continent.id} data-continent={continent.code}>
              <Link
                className="continent-filter__pill"
                href={hrefFor(continent)}
                aria-current={continent.id === selectedId ? "true" : undefined}
                scroll={false}
              >
                {continent.display_name}
                {countFor && (
                  <span className="continent-filter__count">[{countFor(continent)}]</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </div>
  );
}
