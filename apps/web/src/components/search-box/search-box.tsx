"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import "./search-box.css";

type SearchBoxProps = {
  /** The search currently applied, as read from the URL. */
  query: string;
  placeholder: string;
};

/** Writes the typed text to ?q=, keeping the other filters in the URL. */
export function SearchBox({ query, placeholder }: SearchBoxProps) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Follow URL changes (e.g. the Back button) without overwriting typing.
  useEffect(() => {
    const input = inputRef.current;
    if (input && document.activeElement !== input) input.value = query;
  }, [query]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const apply = (text: string) => {
    clearTimeout(timer.current);
    // Read the URL now: a continent may have been picked meanwhile.
    const params = new URLSearchParams(window.location.search);
    if (text.trim()) params.set("q", text.trim());
    else params.delete("q");
    const search = params.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };

  return (
    <form
      className="search-box"
      role="search"
      onClick={() => inputRef.current?.focus()}
      onSubmit={(event) => {
        event.preventDefault();
        apply(inputRef.current?.value ?? "");
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        name="q"
        defaultValue={query}
        placeholder={placeholder}
        aria-label={placeholder.replace("…", "")}
        autoComplete="off"
        onChange={(event) => {
          const text = event.target.value;
          clearTimeout(timer.current);
          timer.current = setTimeout(() => apply(text), 300);
        }}
      />
    </form>
  );
}
