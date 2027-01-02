"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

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

type TimelineMode = "existing" | "range";

const STATUS_OPTIONS: { value: EntityStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "current", label: "Current" },
  { value: "extinct", label: "Extinct" },
];

function YearInput({
  value,
  onCommit,
  ...props
}: {
  value?: number;
  onCommit: (rawValue: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const [draft, setDraft] = useState(value != null ? String(value) : "");
  const isFocused = useRef(false);

  // Sync from URL only when not actively typing (e.g. Clear All / Back button)
  useEffect(() => {
    if (!isFocused.current) {
      setDraft(value != null ? String(value) : "");
    }
  }, [value]);

  const commit = (nextValue: string) => {
    const normalized = nextValue.trim();
    const current = value != null ? String(value) : "";
    if (normalized !== current) {
      onCommit(normalized);
    }
  };

  return (
    <input
      {...props}
      type="number"
      inputMode="numeric"
      className="secondary-filters__year-input"
      value={draft}
      onFocus={() => {
        isFocused.current = true;
      }}
      onChange={(e) => {
        const next = e.target.value;
        setDraft(next);
        // Optional: auto-apply immediately once cleared or when 4 digits are reached
        if (next.trim() === "" || /^-?\d{4}$/.test(next.trim())) {
          commit(next);
        }
      }}
      onBlur={() => {
        isFocused.current = false;
        commit(draft);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        }
      }}
    />
  );
}

export function SecondaryFilters({ entityTypes, filters }: SecondaryFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCurrentStatus = filters.status === "current";

  const hasRangeValues =
    filters.validFromMin != null ||
    filters.validFromMax != null ||
    (!isCurrentStatus && (filters.validToMin != null || filters.validToMax != null));

  const [timelineMode, setTimelineMode] = useState<TimelineMode>(
    hasRangeValues ? "range" : "existing",
  );

  // Sync mode if user navigates via Back/Forward buttons
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (hasRangeValues) setTimelineMode("range");
      else if (filters.activeInYear != null) setTimelineMode("existing");
    }, 0);
    return () => clearTimeout(timeout);
  }, [hasRangeValues, filters.activeInYear]);

  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(debounceTimer.current), []);

  const updateYearParam = (key: string, rawValue: string) => {
    const params = new URLSearchParams(window.location.search);
    const trimmed = rawValue.trim();
    if (/^-?\d{1,4}$/.test(trimmed)) {
      params.set(key, trimmed);
    } else {
      params.delete(key);
    }
    if (key === "year") {
      params.delete("fromMin");
      params.delete("fromMax");
      params.delete("toMin");
      params.delete("toMax");
    } else {
      params.delete("year");
    }
    const search = params.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };

  const switchTimelineMode = (nextMode: TimelineMode) => {
    setTimelineMode(nextMode);
    clearTimeout(debounceTimer.current);
    const params = new URLSearchParams(window.location.search);
    if (nextMode === "existing") {
      params.delete("fromMin");
      params.delete("fromMax");
      params.delete("toMin");
      params.delete("toMax");
    } else {
      params.delete("year");
    }
    const search = params.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };

  const sortedTypes = [...entityTypes].sort(
    (a, b) => a.sort_order - b.sort_order || a.id - b.id,
  );
  const allTypeCodes = sortedTypes.map((t) => t.code);

  const isAllTypesSelected = filters.entityTypeCodes.length === 0;
  const activeStatusIndex = Math.max(
    0,
    STATUS_OPTIONS.findIndex((o) => o.value === filters.status),
  );

  const activeDateCount =
    (filters.activeInYear != null ? 1 : 0) +
    (filters.validFromMin != null ? 1 : 0) +
    (filters.validFromMax != null ? 1 : 0) +
    (!isCurrentStatus && filters.validToMin != null ? 1 : 0) +
    (!isCurrentStatus && filters.validToMax != null ? 1 : 0);

  const activeCount =
    (filters.status !== "all" ? 1 : 0) +
    filters.entityTypeCodes.length +
    activeDateCount;

  const clearHref = buildCountriesHref({
    continent: filters.continent,
    query: filters.query,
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
        {/* 1. Status */}
        <div className="secondary-filters__group" role="group" aria-label="Filter by status">
          <span className="secondary-filters__label">Status</span>
          <div
            className="secondary-filters__segmented"
            style={{ "--active-index": activeStatusIndex } as CSSProperties}
          >
            {STATUS_OPTIONS.map((option) => {
              const isActive = filters.status === option.value;
              const href = buildCountriesHref({
                ...filters,
                status: option.value,
                ...(option.value === "current"
                  ? { validToMin: undefined, validToMax: undefined }
                  : {}),
              });
              return createElement(
                Link,
                {
                  key: option.value,
                  href,
                  className:"secondary-filters__segment",
                  "aria-current": isActive ? "true" : undefined,
                  scroll: false,
                },
                option.label,
              );
            })}
          </div>
        </div>

        {/* 2. Mode-Switched Lifespan / Period */}
        <div className="secondary-filters__group" role="group" aria-label="Filter by period">
          <span className="secondary-filters__label">Period</span>
          <div className="secondary-filters__timeline">
            <div
              className="secondary-filters__mode-switch"
              style={
                {
                  "--active-mode": timelineMode === "range" ? 1 : 0,
                } as CSSProperties
              }
            >
              <button
                type="button"
                className="secondary-filters__mode-btn"
                aria-pressed={timelineMode === "existing"}
                onClick={() => switchTimelineMode("existing")}
              >
                Existing in
              </button>
              <button
                type="button"
                className="secondary-filters__mode-btn"
                aria-pressed={timelineMode === "range"}
                onClick={() => switchTimelineMode("range")}
              >
                Created / Ended
              </button>
            </div>

            {timelineMode === "existing" ? (
              <YearInput
                placeholder="Year"
                aria-label="Existing in year"
                value={filters.activeInYear}
                onCommit={(val) => updateYearParam("year", val)}
              />
            ) : (
              <div className="secondary-filters__year-ranges">
                <div className="secondary-filters__range-pair">
                  <span className="secondary-filters__range-label">Created</span>
                  <YearInput
                    placeholder="From"
                    aria-label="Created from year"
                    value={filters.validFromMin}
                    onCommit={(val) => updateYearParam("fromMin", val)}
                  />
                  <span className="secondary-filters__range-dash" aria-hidden="true">–</span>
                  <YearInput
                    placeholder="To"
                    aria-label="Created to year"
                    value={filters.validFromMax}
                    onCommit={(val) => updateYearParam("fromMax", val)}
                  />
                </div>

                <div
                  className={`secondary-filters__range-pair ${
                    isCurrentStatus ? "is-disabled" : ""
                  }`}
                  title={
                    isCurrentStatus
                      ? "Current entities have no end year"
                      : undefined
                  }
                >
                  <span className="secondary-filters__range-label">Ended</span>
                  <YearInput
                    placeholder="From"
                    aria-label="Ended from year"
                    disabled={isCurrentStatus}
                    value={isCurrentStatus ? undefined : filters.validToMin}
                    onCommit={(val) => updateYearParam("toMin", val)}
                  />
                  <span className="secondary-filters__range-dash" aria-hidden="true">–</span>
                  <YearInput
                    placeholder="To"
                    aria-label="Ended to year"
                    disabled={isCurrentStatus}
                    value={isCurrentStatus ? undefined : filters.validToMax}
                    onCommit={(val) => updateYearParam("toMax", val)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Territory Type */}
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
