"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { Icon } from "@/components/icons";

const navigationItems = [
  { label: "Countries", href: "/browse/countries" },
  { label: "Explore", href: "/browse/currencies" },
  { label: "My Collection", href: "/collection", requiresLogin: true },
];

export function SiteHeader() {
  const loginDialogRef = useRef<HTMLDialogElement>(null);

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
          <Icon name="login" size={20} />
          <span className="login-button__label">Log in</span>
        </button>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigationItems.map((item) =>
            item.requiresLogin ? (
              <button
                className="main-nav__link"
                key={item.href}
                type="button"
                onClick={openLoginDialog}
              >
                {item.label}
              </button>
            ) : (
              <Link className="main-nav__link" key={item.href} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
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
