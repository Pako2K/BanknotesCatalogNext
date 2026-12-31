"use client";

import { createElement, useState, type CSSProperties } from "react";
import Link from "next/link";

import type { EntityType } from "@/lib/banknotes-api/types";
import {
  buildCountriesHref,
  selectAllEntityTypes,
  toggleEntityType,
  type CountryFilters,
  type EntityStatus,
} from "@/lib/countries/filters";

import "./secondary-filters.css";

type SecondaryFiltersProps = {
  entityTypes: EntityType[];
  filters: CountryFilters;
};

const STATUS_OPTIONS: { value: EntityStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "current", label: "Current" },
  { value: "extinct", label: "Extinct" },
];

export function SecondaryFilters({ entityTypes, filters }: SecondaryFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sortedTypes = [...entityTypes].sort(
    (a, b) => a.sort_order - b.sort_order || a.id - b.id,
  );
  const allTypeCodes = sortedTypes.map((t) => t.code);

  const isAllTypesSelected = filters.entityTypeCodes.length === 0;
  const activeStatusIndex = Math.max(
    0,
    STATUS_OPTIONS.findIndex((o) => o.value === filters.status),
  );

  const activeCount =
    (filters.status !== "all" ? 1 : 0) + filters.entityTypeCodes.length;

  const clearHref = buildCountriesHref({
    ...filters,
    status: "all",
    entityTypeCodes: [],
  });

  return (
    <div className="secondary-filters">
      <div className="secondary-filters__mobile-bar">
        <button
          type="button"
          className="secondary-filters__toggle"
          aria-expanded={mobileOpen}
          aria-controls="secondary-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="secondary-filters__badge">{activeCount}</span>
          )}
          <span className="secondary-filters__chevron" aria-hidden="true">
            {mobileOpen ? "▲" : "▼"}
          </span>
        </button>

        {activeCount > 0 &&
          createElement(
            Link,
            { href: clearHref, className: "secondary-filters__clear", scroll: false },
            "Clear All",
          )}
      </div>

      <div
        id="secondary-filters-panel"
        className={`secondary-filters__panel ${mobileOpen ? "is-open" : ""}`}
      >
        <div className="secondary-filters__group" role="group" aria-label="Filter by status">
          <span className="secondary-filters__label">Status</span>
          <div
            className="secondary-filters__segmented"
            style={{ "--active-index": activeStatusIndex } as CSSProperties}
          >
            {STATUS_OPTIONS.map((option) => {
              const isActive = filters.status === option.value;
              const href = buildCountriesHref({ ...filters, status: option.value });
              return createElement(
                Link,
                {
                  key: option.value,
                  href,
                  className: "secondary-filters__segment",
                  "aria-current": isActive ? "true" : undefined,
                  scroll: false,
                },
                option.label,
              );
            })}
          </div>
        </div>

        {sortedTypes.length > 0 && (
          <div
            className="secondary-filters__group"
            role="group"
            aria-label="Filter by territory type"
          >
            <span className="secondary-filters__label">Territory Type</span>
            <div className="secondary-filters__chips">
              {createElement(
                Link,
                {
                  href: buildCountriesHref(selectAllEntityTypes(filters)),
                  className: "secondary-filters__chip",
                  "aria-pressed": isAllTypesSelected,
                  scroll: false,
                },
                <span className="secondary-filters__checkbox" aria-hidden="true">
                  ✓
                </span>,
                "All",
              )}

              {sortedTypes.map((type) => {
                const isSelected = filters.entityTypeCodes.includes(type.code);
                const href = buildCountriesHref(
                  toggleEntityType(filters, type.code, allTypeCodes),
                );
                return createElement(
                  Link,
                  {
                    key: type.id,
                    href,
                    title: type.description,
                    className: "secondary-filters__chip",
                    "aria-pressed": isSelected,
                    scroll: false,
                  },
                  <span className="secondary-filters__checkbox" aria-hidden="true">
                    ✓
                  </span>,
                  type.display_name,
                );
              })}
            </div>
          </div>
        )}

        {activeCount > 0 && (
          <div className="secondary-filters__actions">
            {createElement(
              Link,
              { href: clearHref, className: "secondary-filters__clear", scroll: false },
              "Clear All",
            )}
          </div>
        )}
      </div>
    </div>
  );
}
