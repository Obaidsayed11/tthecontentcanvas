import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import { articles } from "@/content/insights";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Insights on Social Media & Content",
  description:
    "Practical notes from The Content Canvas on Instagram content, social media strategy, brand building, Meta Ads and websites.",
  path: "/insights",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsPage() {
  const sorted = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insights", path: "/insights" }]}
        label="Notes from the studio"
        title={
          <>
            Insights<span className="editorial normal-case text-terracotta">, plainly put.</span>
          </>
        }
        intro={<p>Short, useful notes on content, social media and brand — the things we explain to clients, written down.</p>}
      />
      <section aria-label="Articles" className="gutter pb-28 md:pb-40">
        <ol className="border-t border-charcoal/20">
          {sorted.map((a, i) => (
            <li key={a.slug} data-reveal="up" className="border-b border-charcoal/20">
              <article>
                <Link href={`/insights/${a.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:items-baseline md:py-14">
                  <span className="editorial text-2xl text-brick md:col-span-1">0{i + 1}</span>
                  <span className="md:col-span-8">
                    <h2 className="display text-[clamp(2rem,4.4vw,4rem)] leading-[0.95] transition-transform duration-500 ease-[var(--ease-paper)] group-hover:translate-x-2">
                      {a.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/85">{a.description}</p>
                  </span>
                  <span className="flex items-center justify-between gap-4 text-sm font-semibold text-muted md:col-span-3 md:flex-col md:items-end">
                    <span>
                      <span className="eyebrow mr-3 text-charcoal">{a.category}</span>
                      <time dateTime={a.published}>{fmt(a.published)}</time> · {a.readingTime}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-7 text-charcoal transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </Link>
              </article>
            </li>
          ))}
        </ol>
      </section>
      <FinalCTA />
    </>
  );
}
