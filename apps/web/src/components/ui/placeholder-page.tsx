import Link from "next/link";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to home",
}: PlaceholderPageProps) {
  return (
    <main className="placeholder-page">
      <div className="placeholder-page__card">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        <Link className="button button--secondary" href={backHref}>
          {backLabel}
        </Link>
      </div>
    </main>
  );
}
