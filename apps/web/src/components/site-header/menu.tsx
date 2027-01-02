"use client";

import Link from "next/link";

import { Icon } from "@/components/ui/icons";

import type { CatalogBadges } from "@/lib/catalog-badges";

import "./menu.css";

const browseCards = [
  {
    title: "Countries",
    description: "Countries, territories and monetary unions.",
    href: "/browse/countries",
    icon: "globe" as const,
  },
  {
    title: "Currencies",
    description: "From dollars to dinars, past and present.",
    href: "/browse/currencies",
    icon: "currency" as const,
  },
  {
    title: "Denominations",
    description: "Find notes by their face value.",
    href: "/browse/denominations",
    icon: "denomination" as const,
  },
  {
    title: "Issue years",
    description: "See what was issued in any year.",
    href: "/browse/issue-years",
    icon: "year" as const,
  },
];

const toolsCards = [
  {
    title: "Advanced search",
    description: "Combine multiple filters to find notes.",
    href: "/search",
    icon: "filter" as const,
  },
  {
    title: "My Collection",
    description: "Track the notes you own and follow your statistics.",
    href: "/collection",
    icon: "collection" as const,
    requiresLogin: true,
  },
];

export default function Menu({ badges = {} }: { badges?: CatalogBadges }) {
  return (
    <section className="catalog-menu" aria-labelledby="catalog-menu-title">
      <div>
        <h2 id="catalog-menu-title">Choose where to begin</h2>
      </div>

      <div className="menu-browse-grid">
        {browseCards.map((item) => {
          const badge = badges[item.href];

          return (
            <Link className="menu-card" href={item.href} key={item.href}>
              <span className="menu-card__icon-wrapper">
                <span className="menu-card__icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  →
                </span>
              </span>
              <strong>{item.title}</strong>
              <span className="menu-card__description">{item.description}</span>
              {badge && <span className="menu-card__badge">{badge}</span>}
            </Link>
          );
        })}
      </div>

      <div className="menu-tools-grid">
        {toolsCards.map((item) => {
          const cardContent = (
            <span className="menu-card__tools-wrapper">
              <span className="menu-card__icon">
                <Icon name={item.icon} size={24} />
              </span>
              <span className="menu-card__text-content">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
                {badges[item.href] && (
                  <span className="menu-card__badge">{badges[item.href]}</span>
                )}
              </span>
              {item.requiresLogin ? (
                <span className="menu-card__cta-pill" aria-hidden="true">
                  Log in →
                </span>
              ) : (
                <span className="menu-card__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          );

          return item.requiresLogin ? (
            <button
              className="menu-card menu-card__locked"
              key={item.href}
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-login-dialog"))
              }
            >
              {cardContent}
              <span className="screen-reader-only">Login required</span>
            </button>
          ) : (
            <Link className="menu-card" href={item.href} key={item.href}>
              {cardContent}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
