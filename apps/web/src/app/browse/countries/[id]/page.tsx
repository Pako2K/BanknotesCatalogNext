import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { PlaceholderPage } from "@/components/ui/placeholder-page";
import { ApiError, getGeographicEntity } from "@/lib/banknotes-api/client";

export async function CountryContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const country = await getGeographicEntity(Number(id)).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  return (
    <PlaceholderPage
      eyebrow="Country"
      title={country.short_name}
      description="The details of this country and its banknotes will be added in a later iteration."
      backHref="/browse/countries"
      backLabel="Back to countries"
    />
  );
}

export default function CountryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<main className="placeholder-page">Loading…</main>}>
      <CountryContent params={params} />
    </Suspense>
  );
}
