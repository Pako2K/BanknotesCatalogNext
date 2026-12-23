"use client";

import Link from "next/link";

import { Icon } from "@/components/icons";

const browseCards = [
  {
    title: "Countries",
    description:
      "Countries, territories and monetary unions.",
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
  }
];

const toolsCards = [
  {
    title: "Advanced search",
    description:
      "Combine multiple filters to find notes.",
    href: "/search",
    icon: "search" as const,
  },
  {
    title: "My Collection",
    description: "Track the notes you own and your statistics.",
    href: "/collection",
    icon: "collection" as const,
    requiresLogin: true,
  }
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Reference catalog & personal collection</p>
          <h1>BANKNOTES<br />CATALOG &<br />COLLECTION<br />MANAGEMENT</h1>
          <p className="hero__lead">
            Browse paper money by country, currency, denomination or
            year.<br />View detailed statistics for both the catalog and your collection.
          </p>
        </div>
      </section>

      <section className="catalog-menu" aria-labelledby="catalog-menu-title">
        <div>
          <h2 id="catalog-menu-title">Choose where to begin</h2>
        </div>

        <div className="menu-browse-grid">
          {browseCards.map((item) =>
            <Link className="menu-card" href={item.href} key={item.href}>
              <div className="menu-card__icon-wrapper">
                <span className="menu-card__icon">
                  <Icon name={item.icon} size={26} />
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <strong>{item.title}</strong>
              <span className="menu-card__description">{item.description}</span>
            </Link>
            )
          }
        </div>

        <div className="menu-tools-grid">
          {toolsCards.map((item) => {
            const cardContent = (
              <div className="menu-card__tools-wrapper">
                <span className="menu-card__icon">
                  <Icon name={item.icon} size={26} />
                </span>
                <span className="menu-card__text-content">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  {item.requiresLogin ? (
                    <Icon name="lock" size={22} />
                  ) : (
                    "→"
                  )}
                </span>
              </div>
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
              </button>
            ) : (
              <Link className="menu-card" href={item.href} key={item.href}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
