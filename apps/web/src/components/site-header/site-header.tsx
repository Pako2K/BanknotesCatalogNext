"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Icon, type IconName } from "@/components/ui/icons";

import "./site-header.css";

type BrowseItem =
  | { label: string; href: string; icon: IconName }
  | { divider: true };

const browseItems: BrowseItem[] = [
  { label: "By currency", href: "/browse/currencies", icon: "currency" },
  { label: "By denomination", href: "/browse/denominations", icon: "denomination" },
  { label: "By issue year", href: "/browse/issue-years", icon: "year" },
  { divider: true },
  { label: "Advanced search", href: "/search", icon: "filter" },
];

function BrowseMenu({ isActive }: { isActive: boolean }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const open = hovered || pinned;

  const close = () => {
    setHovered(false);
    setPinned(false);
  };

  useEffect(() => {
    if (!open) return;

    const closeAll = () => {
      setHovered(false);
      setPinned(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) closeAll();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      className="main-nav__item"
      ref={containerRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
    >
      <button
        className={`main-nav__link main-nav__link--dropdown ${
          isActive ? "main-nav__link--active" : ""
        }`}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="browse-dropdown"
        onClick={() => (open ? close() : setPinned(true))}
      >
        Browse
        <Icon name={open ? "chevronUp" : "chevronDown"} size={16} />
      </button>

      {open && (
        <div className="dropdown" id="browse-dropdown">
          <ul className="dropdown__panel">
            {browseItems.map((item, index) =>
              "divider" in item ? (
                <li className="dropdown__divider" role="separator" key={index} />
              ) : (
                <li key={item.href}>
                  <Link
                    className={`dropdown__link ${
                      pathname.startsWith(item.href) ? "dropdown__link--active" : ""
                    }`}
                    href={item.href}
                    onClick={close}
                  >
                    <span className="dropdown__icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const loginDialogRef = useRef<HTMLDialogElement>(null);

  const isCountriesActive = pathname.startsWith("/browse/countries");
  const isBrowseActive =
    pathname.startsWith("/browse/currencies") ||
    pathname.startsWith("/browse/denominations") ||
    pathname.startsWith("/browse/issue-years") ||
    pathname.startsWith("/search");
  const isCollectionActive = pathname.startsWith("/collection");

  const isOverBanner = pathname.startsWith("/browse/");

  const openLoginDialog = () => {
    const dialog = loginDialogRef.current;
    if (!dialog) return;

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  useEffect(() => {
    const handleOpenLogin = () => openLoginDialog();
    window.addEventListener("open-login-dialog", handleOpenLogin);
    return () => window.removeEventListener("open-login-dialog", handleOpenLogin);
  }, []);

  return (
    <header className={`site-header ${isOverBanner ? "site-header--over-banner" : ""}`}>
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
              width={104}
              height={104}
              unoptimized
            />
          </span>
          <span className="brand-divider" aria-hidden="true"></span>

          <div className="brand-title">
            <span className="brand-title-main">World Banknotes</span>
            <span className="brand-title-sub">Catalog</span>
          </div>
        </Link>

        <button
          className="login-button"
          type="button"
          aria-label="Log in"
          onClick={openLoginDialog}
        >
          <Icon name="login" />
          <span className="login-button__label">Log in</span>
        </button>

        <nav className="main-nav" aria-label="Primary navigation">
          <Link
            className={`main-nav__link ${
              isCountriesActive ? "main-nav__link--active" : ""
            }`}
            aria-current={isCountriesActive ? "page" : undefined}
            href="/browse/countries"
          >
            Countries
          </Link>

          <BrowseMenu isActive={isBrowseActive} />

          <button
            className={`main-nav__link ${
              isCollectionActive ? "main-nav__link--active" : ""
            }`}
            type="button"
            onClick={openLoginDialog}
          >
            My Collection
          </button>
        </nav>
      </div>

      <dialog className="login-dialog" ref={loginDialogRef}>
        <form method="dialog" className="login-dialog__content">
          <button
            className="login-dialog__close"
            type="submit"
            aria-label="Close login window"
          >
            ×
          </button>
          <p className="eyebrow">Account access</p>
          <h2>Log in</h2>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" />
          </label>
          <label>
            Password
            <input type="password" name="password" autoComplete="current-password" />
          </label>
          <button className="login-dialog__submit" type="submit">
            Continue
          </button>
        </form>
      </dialog>
    </header>
  );
}
