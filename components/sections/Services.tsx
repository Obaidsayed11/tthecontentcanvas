import { services } from "@/content/services";
import SectionLabel from "@/components/ui/SectionLabel";
import ServicesExplorer from "./ServicesExplorer";
import { Squiggle } from "@/components/visuals/Doodles";

/** Server wrapper: heading + intro are static HTML; only the explorer is interactive. */
export default function Services() {
  const items = services.map(({ slug, number, title, visual, kicker, summary, includes }) => ({
    slug,
    number,
    title,
    visual,
    kicker,
    summary,
    includes,
  }));
  return (
    <section aria-labelledby="services-title" className="on-dark torn-top relative bg-charcoal py-24 text-ivory md:py-36">
      <div className="absolute inset-0 opacity-30 mix-blend-screen [background-image:var(--grain)]" aria-hidden="true" />
      <div className="gutter relative">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="03" className="text-ivory/80">
              What we do
            </SectionLabel>
            <h2 id="services-title" className="display mt-6 text-[clamp(3.4rem,9vw,8.5rem)]">
              <span data-reveal="split" className="block">
                Creative <span className="text-mustard">thinking.</span>
              </span>
              <span data-reveal="split" data-delay="0.1" className="block">
                Technical <span className="editorial normal-case text-terracotta">doing.</span>
              </span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-4">
            <p data-reveal="up" className="max-w-md text-lg leading-relaxed text-ivory/85">
              Six disciplines under one roof — so the idea, the post, the ad and the website all come from the same place and tell the
              same story.
            </p>
            <Squiggle data-reveal="draw" className="mt-6 w-40 text-mustard" strokeWidth={3} />
          </div>
        </div>
        <div className="mt-16 md:mt-24">
          <ServicesExplorer items={items} />
        </div>
      </div>
    </section>
  );
}
