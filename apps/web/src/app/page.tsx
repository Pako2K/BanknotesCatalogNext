import Link from "next/link";

import { Icon } from "@/components/icons";

const menuItems = [
  {
    title: "Countries & territories",
    description:
      "Browse countries, territories and economic unions.",
    href: "/browse/countries",
    icon: "globe" as const,
  },
  {
    title: "Currencies",
    description: "Explore banknotes by currency and its historical changes.",
    href: "/browse/currencies",
    icon: "currency" as const,
  },
  {
    title: "Denominations",
    description: "Find notes by face value and currency unit.",
    href: "/browse/denominations",
    icon: "denomination" as const,
  },
  {
    title: "Issue years",
    description: "Browse the catalog by the year a note was issued.",
    href: "/browse/issue-years",
    icon: "year" as const,
  },
  {
    title: "Banknote search",
    description:
      "Choose multiple filters to narrow the catalog. Search is coming next.",
    href: "/search",
    icon: "search" as const,
  },
  {
    title: "My collection",
    description: "Sign in to view your personal banknote collection.",
    href: "/collection",
    icon: "collection" as const,
    disabled: true,
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Reference catalog & personal collection</p>
          <h1>WORLD BANKNOTES CATALOG</h1>
          <p className="hero__lead">
            Explore banknotes by country, currency, denomination, and issue
            year, manage your personal collection, and discover statistics for
            both the catalog and your collection.
          </p>
        </div>

      </section>

      <section className="catalog-menu" aria-labelledby="catalog-menu-title">
        <div className="section-heading">
          <div>
            <h2 id="catalog-menu-title">Choose where to begin</h2>
          </div>
          <p>
            Browse by country, currency, denomination, or issue year, use the
            multi-filter search, or review your personal collection.
          </p>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) =>
            item.disabled ? (
              <div
                className="menu-card menu-card--disabled"
                key={item.href}
                aria-disabled="true"
              >
                <span className="menu-card__icon">
                  <Icon name={item.icon} size={26} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                  <span className="menu-card__status">Sign-in required</span>
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  <Icon name="lock" size={18} />
                </span>
              </div>
            ) : (
              <Link className="menu-card" href={item.href} key={item.href}>
                <span className="menu-card__icon">
                  <Icon name={item.icon} size={26} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ),
          )}
        </div>
      </section>
    </main>
  );
}
