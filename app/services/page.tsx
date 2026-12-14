import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Process from "@/components/sections/Process";
import FinalCTA from "@/components/sections/FinalCTA";
import ServiceVisualStage from "@/components/visuals/ServiceVisuals";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Creative Marketing & Digital Services",
  description:
    "Social media management, content creation, brand strategy, Meta Ads, web development and custom software — creative marketing and digital solutions from one studio.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        label="Creative marketing + digital solutions"
        title={
          <>
            Six ways we <span className="editorial normal-case text-terracotta">help</span> brands grow.
          </>
        }
        intro={
          <p>
            One studio for the thinking, the making and the building. Pick a single service or combine them — they&apos;re designed to
            work together.
          </p>
        }
      />

      <section aria-label="All services" className="gutter pb-28 md:pb-40">
        <ol className="space-y-24 md:space-y-36">
          {services.map((s, i) => (
            <li key={s.slug} className="grid items-center gap-10 md:grid-cols-12">
              <div className={cn("md:col-span-6", i % 2 ? "md:order-2 md:col-start-7" : "")}>
                <div data-reveal="clip">
                  <ServiceVisualStage visual={s.visual} className="aspect-square w-full" />
                </div>
              </div>
              <div className={cn("md:col-span-5", i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8")}>
                <p data-reveal="fade" className="editorial text-2xl text-brick">
                  ({s.number})
                </p>
                <h2 data-reveal="split" className="display mt-3 text-[clamp(2.8rem,5.4vw,5.2rem)]">
                  {s.title}
                </h2>
                <p data-reveal="up" className="editorial mt-5 text-2xl leading-snug">
                  {s.kicker}
                </p>
                <p data-reveal="up" className="mt-4 text-lg leading-relaxed text-charcoal/85">
                  {s.summary}
                </p>
                <ul data-reveal="up" className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 text-sm font-semibold sm:grid-cols-2">
                  {s.includes.map((inc) => (
                    <li key={inc.title} className="flex items-center gap-2 border-b border-charcoal/10 py-2">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-terracotta" />
                      {inc.title}
                    </li>
                  ))}
                </ul>
                <Link
                  data-reveal="up"
                  href={`/services/${s.slug}`}
                  className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-6 text-xs font-bold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-terracotta"
                >
                  {s.title} <span className="sr-only">service details</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Process />
      <FinalCTA />
    </>
  );
}
