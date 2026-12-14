import { notFound } from "next/navigation";

import { PlaceholderPage } from "@/components/placeholder-page";

const categories = {
  countries: {
    title: "Countries & territories",
    description:
      "Browse countries, territories and economic unions.",
  },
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

export default async function BrowsePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!(category in categories)) {
    notFound();
  }

  const selectedCategory = categories[category as Category];

  return (
    <PlaceholderPage
      eyebrow="Catalog browse"
      title={selectedCategory.title}
      description={`${selectedCategory.description} This browse view is the next catalog iteration.`}
    />
  );
}
