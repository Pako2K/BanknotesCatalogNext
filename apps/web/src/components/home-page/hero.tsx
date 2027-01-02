"use client";

import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";

import { Icon } from "@/components/ui/icons";

import "./hero.css";

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <section className="hero">
      <div className="hero__copy">
        <p className="eyebrow">Reference catalog &amp; personal collection</p>
        <h1>Explore the World’s Paper Money</h1>
        <p className="hero__lead">
          Browse banknotes by country, currency, denomination or year.
          Build your collection and follow its statistics.
        </p>

        <form className="hero-search" onSubmit={handleSubmit} role="search">
          <span className="hero-search__icon">
            <Icon name="search" size={18} />
          </span>
          <input
            type="search"
            className="hero-search__input"
            placeholder="Search a country..."
            aria-label="Search a country"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="hero-search__submit">
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
