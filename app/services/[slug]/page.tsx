import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import ServiceVisualStage from "@/components/visuals/ServiceVisuals";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import { getService, services } from "@/content/services";
import { articles } from "@/content/insights";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, serviceSchema } from "@/lib/structured-data";
import { Squiggle } from "@/components/visuals/Doodles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const reading = articles.filter((a) => a.relatedService === service.slug);

  return (
    <>
      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs)]} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        label={`Service ${service.number} / 06`}
        title={service.title}
        className="[&_h1]:text-[clamp(3rem,9vw,9rem)]"
        intro={<p className="editorial text-[1.6rem] leading-snug text-charcoal md:text-[2rem]">{service.kicker}</p>}
      />

      {/* Intro + stage */}
      <section aria-label="Overview" className="gutter grid gap-12 pb-24 md:grid-cols-12 md:pb-32">
        <div className="space-y-6 text-lg leading-relaxed text-charcoal/85 md:col-span-5">
          {service.intro.map((p, i) => (
            <p key={i} data-reveal="up" className={i === 0 ? "font-serif text-[1.7rem] font-medium leading-[1.2] text-charcoal" : ""}>
              {p}
            </p>
          ))}
          <div data-reveal="up" className="flex flex-wrap gap-3 pt-2">
            <Button href="/contact" variant="ink">
              Start a project
            </Button>
            <Button href="/work" variant="outline">
              See our work
            </Button>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <div data-reveal="clip">
            <ServiceVisualStage visual={service.visual} className="aspect-square w-full" />
          </div>
        </div>
      </section>

      {/* What's included */}
      <section aria-labelledby="includes-title" className="on-dark relative bg-charcoal py-24 text-ivory md:py-32">
        <div className="gutter">
          <h2 id="includes-title" data-reveal="split" className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            What&apos;s <span className="text-mustard">included</span>
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((inc, i) => (
              <li key={inc.title} data-reveal="up" className="bg-charcoal p-8">
                <span className="editorial text-xl text-mustard">0{i + 1}</span>
                <h3 className="display mt-4 text-[1.9rem] leading-[1]">{inc.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/85">{inc.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="gutter py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="approach-title" data-reveal="split" className="display text-[clamp(2.8rem,5vw,4.8rem)]">
              How we <span className="editorial normal-case text-terracotta">approach</span> it
            </h2>
            <Squiggle data-reveal="draw" aria-hidden="true" className="mt-6 w-40 text-terracotta" strokeWidth={3} />
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            {service.approach.map((a, i) => (
              <li key={a.title} data-reveal="up" className="border-t-2 border-charcoal pt-5">
                <p className="eyebrow text-brick">Step {i + 1}</p>
                <h3 className="display mt-3 text-3xl">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/85">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables + good fit */}
      <section aria-label="Deliverables and fit" className="bg-parchment py-24 md:py-32">
        <div className="gutter grid gap-14 md:grid-cols-2">
          <div data-reveal="up">
            <h2 className="display text-[clamp(2.4rem,4vw,3.6rem)]">What you get</h2>
            <ul className="mt-8 flex flex-wrap gap-3">
              {service.deliverables.map((d) => (
                <li key={d} className="rounded-full border border-charcoal/30 bg-ivory px-4 py-2 font-semibold">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="up">
            <h2 className="display text-[clamp(2.4rem,4vw,3.6rem)]">A good fit for</h2>
            <ul className="mt-8 space-y-4">
              {service.goodFit.map((g) => (
                <li key={g} className="flex gap-3 text-lg leading-snug">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-terracotta" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="gutter py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <h2 id="faq-title" data-reveal="split" className="display text-[clamp(2.8rem,5vw,4.8rem)] md:col-span-4">
            Questions, answered
          </h2>
          <div className="md:col-span-7 md:col-start-6">
            {service.faqs.map((f) => (
              <details key={f.q} className="group border-t border-charcoal/20 last:border-b">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-6 text-lg leading-relaxed text-charcoal/85">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <nav aria-labelledby="related-title" className="gutter pb-24 md:pb-32">
        <h2 id="related-title" className="eyebrow text-brick">
          Works well with
        </h2>
        <ul className="mt-6 border-t border-charcoal/20">
          {related.map((r) => (
            <li key={r.slug} className="border-b border-charcoal/20">
              <Link href={`/services/${r.slug}`} className="group flex items-center justify-between gap-6 py-6">
                <span className="display text-[clamp(2rem,4.6vw,4rem)] transition-transform duration-500 ease-[var(--ease-paper)] group-hover:translate-x-3">
                  {r.title}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>
        {reading.length > 0 && (
          <p className="mt-10 text-lg">
            Further reading:{" "}
            {reading.map((a, i) => (
              <span key={a.slug}>
                {i > 0 && " · "}
                <Link href={`/insights/${a.slug}`} className="font-semibold underline decoration-mustard decoration-2 underline-offset-4 hover:text-brick">
                  {a.title}
                </Link>
              </span>
            ))}
          </p>
        )}
      </nav>

      <FinalCTA />
    </>
  );
}
