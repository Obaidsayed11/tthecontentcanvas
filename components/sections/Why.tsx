import SectionLabel from "@/components/ui/SectionLabel";
import { Stamp } from "@/components/visuals/Doodles";

const principles = [
  { title: "Creative thinking", text: "We start with an idea worth sharing, not a template worth filling. Every brand gets its own visual and verbal voice." },
  { title: "Strategic execution", text: "Content and campaigns are planned around your goals and audience, so effort turns into direction — not just activity." },
  { title: "Consistent content", text: "A rhythm your audience can rely on. Calendars, systems and templates keep quality high month after month." },
  { title: "Platform understanding", text: "Hooks for reels, flow for carousels, formats for ads. We design for how each platform is actually used." },
  { title: "Design quality", text: "Typography, layout and craft that make your brand look as good as what you sell — on every screen." },
  { title: "Technical expertise", text: "Real developers for websites and software, so the experience behind the marketing holds up." },
];

/**
 * WHY — a sticky manifesto headline on the left, an index of principles on the right.
 * Rows are plain, scannable text; a terracotta sheet sweeps in behind each on hover.
 */
export default function Why() {
  return (
    <section aria-labelledby="why-title" className="on-dark relative bg-charcoal py-24 text-ivory md:py-36">
      <div className="absolute inset-0 opacity-30 mix-blend-screen [background-image:var(--grain)]" aria-hidden="true" />
      <div className="gutter relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <SectionLabel index="07" className="text-ivory/80">
              Why The Content Canvas
            </SectionLabel>
            <h2 id="why-title" className="mt-6 display text-[clamp(2.8rem,5.6vw,5.6rem)]">
              <span data-reveal="split" className="block">
                Good design gets <span className="text-mustard">attention.</span>
              </span>
              <span data-reveal="split" data-delay="0.15" className="mt-4 block">
                Good strategy gives it <span className="editorial normal-case text-terracotta">direction.</span>
              </span>
            </h2>
            <div data-spin="160" className="mt-10 hidden w-32 lg:block" aria-hidden="true">
              <Stamp className="w-full text-terracotta" id="stamp-why" text="Content › Strategy › Growth › Content › " />
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {principles.map((p, i) => (
            <li
              key={p.title}
              data-reveal="up"
              className="group relative isolate grid grid-cols-[3rem_1fr] gap-x-4 border-t border-ivory/15 py-8 last:border-b md:grid-cols-[4rem_1fr_1.2fr] md:gap-x-8 md:py-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-terracotta transition-transform duration-700 ease-[var(--ease-paper)] group-hover:scale-x-100"
              />
              <span className="editorial pt-1 text-xl text-mustard transition-colors group-hover:text-ivory">0{i + 1}</span>
              <h3 className="display text-[clamp(1.9rem,2.8vw,2.7rem)] leading-[0.95] transition-transform duration-500 ease-[var(--ease-paper)] group-hover:translate-x-2">
                {p.title}
              </h3>
              <p className="col-start-2 mt-3 leading-relaxed text-ivory/85 md:col-start-3 md:mt-0">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
