import { createElement, Suspense } from "react";
import { notFound } from "next/navigation";

import { PlaceholderPage } from "@/components/ui/placeholder-page";

const categories = {
  currencies: {
    title: "Currencies",
    description:
      "Browse banknotes by currency and explore historical currency changes.",
  },
  denominations: {
    title: "Denominations",
    description:
      "Browse banknotes by face value and the currency unit printed on them.",
  },
  "issue-years": {
    title: "Issue years",
    description: "Browse the catalog by the year a banknote was issued.",
  },
} as const;

type Category = keyof typeof categories;

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!(category in categories)) {
    notFound();
  }

  const selectedCategory = categories[category as Category];

  return createElement(PlaceholderPage, {
    eyebrow: "Catalog browse",
    title: selectedCategory.title,
    description: `${selectedCategory.description} This browse view is the next catalog iteration.`,
  });
}

export default function BrowsePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return createElement(
    Suspense,
    { fallback: <p>Loading…</p> },
    createElement(CategoryContent, { params }),
  );
}
