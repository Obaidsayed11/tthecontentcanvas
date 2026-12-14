import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

/**
 * Inner-page opener: visible breadcrumbs (+ BreadcrumbList JSON-LD), an index label,
 * the page's single H1, and an optional intro and side slot.
 */
export default function PageHero({
  crumbs,
  label,
  title,
  intro,
  aside,
  className,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className={cn("gutter relative pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]", className)}>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={c.path} className="hover:text-charcoal">
                    {c.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              ) : (
                <span aria-current="page" className="text-charcoal">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p data-reveal="fade" className="eyebrow mt-12 text-brick md:mt-16">
        {label}
      </p>
      <div className="mt-5 grid gap-10 md:grid-cols-12 md:items-end">
        <h1 data-reveal="split" className={cn("display text-[clamp(3.4rem,11vw,10.5rem)]", aside ? "md:col-span-8" : "md:col-span-12")}>
          {title}
        </h1>
        {aside && <div className="md:col-span-4 md:pb-3">{aside}</div>}
      </div>
      {intro && (
        <div data-reveal="up" className="mt-8 max-w-2xl text-lg leading-relaxed text-charcoal/85 md:mt-10 md:text-xl">
          {intro}
        </div>
      )}
    </section>
  );
}
