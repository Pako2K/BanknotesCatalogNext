"use client";

import Link from "next/link";

import { Icon } from "@/components/icons";

import "./menu.css";

const browseCards = [
  {
    title: "Countries",
    description: "Countries, territories and monetary unions.",
    badge: "248 Entities",
    href: "/browse/countries",
    icon: "globe" as const,
  },
  {
    title: "Currencies",
    description: "From dollars to dinars, past and present.",
    badge: "182 Currencies",
    href: "/browse/currencies",
    icon: "currency" as const,
  },
  {
    title: "Denominations",
    description: "Find notes by their face value.",
    badge: "350+ Values",
    href: "/browse/denominations",
    icon: "denomination" as const,
  },
  {
    title: "Issue years",
    description: "See what was issued in any year.",
    badge: "1785–Present",
    href: "/browse/issue-years",
    icon: "year" as const,
  },
];

const toolsCards = [
  {
    title: "Advanced search",
    description: "Combine multiple filters to find notes.",
    badge: "Detailed filters",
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

export default function Menu() {
  return (
    <section className="catalog-menu" aria-labelledby="catalog-menu-title">
      <div>
        <h2 id="catalog-menu-title">Choose where to begin</h2>
      </div>

      <div className="menu-browse-grid">
        {browseCards.map((item) => (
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
            <span className="menu-card__badge">{item.badge}</span>
          </Link>
        ))}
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
                {"badge" in item && item.badge && (
                  <span className="menu-card__badge">{item.badge}</span>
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
