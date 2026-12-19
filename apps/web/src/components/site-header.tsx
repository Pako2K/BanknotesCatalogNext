import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/icons";

const navigationItems = [
  { label: "Countries", href: "/browse/countries" },
  { label: "Currencies", href: "/browse/currencies" },
  { label: "Denominations", href: "/browse/denominations" },
  { label: "Issue years", href: "/browse/issue-years" },
  { label: "Search", href: "/search" },
  {
    label: "My collection",
    href: "/collection",
    disabled: true,
  },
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
              width={96}
              height={96}
              unoptimized
              priority
            />
          </span>
          <span>WORLD BANKNOTES CATALOG</span>
        </Link>

        <button className="login-button" type="button" aria-label="Log in">
          <Icon name="login" size={20} />
          <span className="login-button__label">Log in</span>
        </button>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigationItems.map((item) =>
            item.disabled ? (
              <span
                className="main-nav__disabled"
                key={item.href}
                aria-disabled="true"
                title="Sign-in required"
              >
                <span>{item.label}</span>
                <span className="main-nav__status">Sign-in required</span>
              </span>
            ) : (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
