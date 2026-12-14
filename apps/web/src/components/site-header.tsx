import Image from "next/image";
import Link from "next/link";

const navigationItems = [
  { label: "Countries & territories", href: "/browse/countries" },
  { label: "Currencies", href: "/browse/currencies" },
  { label: "Denominations", href: "/browse/denominations" },
  { label: "Issue years", href: "/browse/issue-years" },
  { label: "Search", href: "/search" },
  { label: "My collection", href: "/collection" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          className="brand"
          href="/"
          aria-label="World Banknotes Catalog home"
        >
          <span className="brand__mark">
            <Image
              src="/brand-icon.png"
              alt=""
              width={64}
              height={40}
              priority
            />
          </span>
          <span>WORLD BANKNOTES CATALOG</span>
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
