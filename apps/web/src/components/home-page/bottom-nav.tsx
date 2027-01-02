"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Icon, type IconName } from "@/components/ui/icons";

import "./bottom-nav.css";

type BrowseSheetItem =
  | {
      label: string;
      description: string;
      href: string;
      icon: IconName;
    }
  | { divider: true };

const browseSheetItems: BrowseSheetItem[] = [
  {
    label: "By currency",
    description: "From dollars to dinars, past and present",
    href: "/browse/currencies",
    icon: "currency",
  },
  {
    label: "By denomination",
    description: "Find notes by their face value",
    href: "/browse/denominations",
    icon: "denomination",
  },
  {
    label: "By issue year",
    description: "See what was issued in any year",
    href: "/browse/issue-years",
    icon: "year",
  },
  { divider: true },
  {
    label: "Advanced search",
    description: "Combine multiple filters and catalog numbers",
    href: "/search",
    icon: "filter",
  },
];

export function BottomNav() {
  const pathname = usePathname();
  const [browseOpen, setBrowseOpen] = useState(false);

  const isHomeActive = pathname === "/";
  const isCountriesActive = pathname.startsWith("/browse/countries");
  const isBrowseActive =
    browseOpen ||
    pathname.startsWith("/browse/currencies") ||
    pathname.startsWith("/browse/denominations") ||
    pathname.startsWith("/browse/issue-years") ||
    pathname.startsWith("/search");
  const isCollectionActive = pathname.startsWith("/collection");

  useEffect(() => {
    if (!browseOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBrowseOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [browseOpen]);

  const openLoginDialog = () => {
    setBrowseOpen(false);
    window.dispatchEvent(new CustomEvent("open-login-dialog"));
  };

  return (
    <>
      <nav className="bottom-nav" aria-label="Mobile navigation">
        <Link
          href="/"
          className={`bottom-nav__item ${isHomeActive ? "bottom-nav__item--active" : ""}`}
          aria-current={isHomeActive ? "page" : undefined}
          onClick={() => setBrowseOpen(false)}
        >
          <span className="bottom-nav__icon-wrap">
            <Icon name="home" size={20} />
          </span>
          <span>Home</span>
        </Link>

        <Link
          href="/browse/countries"
          className={`bottom-nav__item ${isCountriesActive ? "bottom-nav__item--active" : ""}`}
          aria-current={isCountriesActive ? "page" : undefined}
          onClick={() => setBrowseOpen(false)}
        >
          <span className="bottom-nav__icon-wrap">
            <Icon name="globe" size={20} />
          </span>
          <span>Countries</span>
        </Link>

        <button
          type="button"
          className={`bottom-nav__item ${isBrowseActive ? "bottom-nav__item--active" : ""}`}
          aria-haspopup="dialog"
          aria-expanded={browseOpen}
          aria-controls="mobile-browse-sheet"
          onClick={() => setBrowseOpen((prev) => !prev)}
        >
          <span className="bottom-nav__icon-wrap">
            <Icon name="search" size={20} />
          </span>
          <span>Browse</span>
        </button>

        <button
          type="button"
          className={`bottom-nav__item ${isCollectionActive ? "bottom-nav__item--active" : ""}`}
          onClick={openLoginDialog}
        >
          <span className="bottom-nav__icon-wrap">
            <Icon name="collection" size={20} />
          </span>
          <span>Collection</span>
        </button>
      </nav>

      {browseOpen && (
        <div
          className="browse-sheet-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBrowseOpen(false);
          }}
        >
          <div
            className="browse-sheet"
            id="mobile-browse-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="browse-sheet-heading"
          >
            <div className="browse-sheet__handle" aria-hidden="true" />
            <div className="browse-sheet__header">
              <h2 className="browse-sheet__title" id="browse-sheet-heading">
                Browse Catalog
              </h2>
              <button
                type="button"
                className="browse-sheet__close"
                aria-label="Close browse menu"
                onClick={() => setBrowseOpen(false)}
              >
                ×
              </button>
            </div>

            <ul className="browse-sheet__list">
              {browseSheetItems.map((item, idx) =>
                "divider" in item ? (
                  <li className="browse-sheet__divider" role="separator" key={idx} />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="browse-sheet__link"
                      onClick={() => setBrowseOpen(false)}
                    >
                      <span className="browse-sheet__icon">
                        <Icon name={item.icon} size={20} />
                      </span>
                      <span className="browse-sheet__text">
                        <strong>{item.label}</strong>
                        <span>{item.description}</span>
                      </span>
                      <span className="browse-sheet__arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
