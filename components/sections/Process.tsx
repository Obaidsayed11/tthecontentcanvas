"use client";
/**
 * PROCESS — five steps joined by one hand-drawn line that draws itself as you scroll.
 * Each stop's marker fills in as the line reaches it. Zig-zag on desktop, single column on mobile.
 */
import { useRef } from "react";
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import SectionLabel from "@/components/ui/SectionLabel";
import { Eye, Lightbulb, Megaphone } from "@/components/visuals/Illustrations";
import { ScribbleCircle, Squiggle } from "@/components/visuals/Doodles";
import { cn } from "@/lib/utils";

const steps = [
  { n: "01", title: "Discover", text: "Understand the brand, the business and the audience — what you sell, who it's for and what makes you different.", Art: () => <Eye className="w-24" /> },
  { n: "02", title: "Strategize", text: "Build the creative and marketing direction: positioning, pillars, channels and the plan to get there.", Art: () => <ScribbleCircle className="h-14 w-28 text-terracotta" strokeWidth={3} /> },
  { n: "03", title: "Create", text: "Develop the content, campaigns and digital experiences — designed, written, edited and built in-house.", Art: () => <Lightbulb className="w-14" /> },
  { n: "04", title: "Launch", text: "Bring the ideas to life: publish, go live, switch on campaigns and make sure everything works on day one.", Art: () => <Megaphone className="w-28" /> },
  { n: "05", title: "Optimize", text: "Measure, learn and improve. Keep what works, rethink what doesn't, and make next month sharper.", Art: () => <Squiggle className="w-28 text-terracotta" strokeWidth={3} /> },
];

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-process-line] path",
        { drawSVG: "0%" },
        { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: "[data-process-list]", start: "top 65%", end: "bottom 65%", scrub: 0.5 } },
      );
      gsap.utils.toArray<HTMLElement>("[data-process-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.4, backgroundColor: "rgba(36,35,33,0)" },
          {
            scale: 1,
            backgroundColor: "#b95645",
            duration: 0.5,
            ease: "back.out(3)",
            scrollTrigger: { trigger: dot, start: "top 65%", toggleActions: "play none none reverse" },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="process-title" className="relative overflow-clip bg-sage py-24 md:py-36">
      <div className="absolute inset-0 opacity-30 mix-blend-multiply [background-image:var(--grain)]" aria-hidden="true" />
      <div className="gutter relative">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="06">Our creative process</SectionLabel>
            <h2 id="process-title" className="display mt-6 text-[clamp(3.2rem,8vw,7.5rem)]">
              <span data-reveal="split" className="block">
                From first chat
              </span>
              <span data-reveal="split" data-delay="0.1" className="block">
                to <span className="editorial normal-case text-terracotta">always on.</span>
              </span>
            </h2>
          </div>
          <p data-reveal="up" className="max-w-sm text-lg leading-relaxed text-charcoal/85 md:col-span-4 md:pb-4">
            Five steps, one line running through them. Simple enough to follow, flexible enough for a single launch or a long-term
            partnership.
          </p>
        </div>

        <ol data-process-list className="relative mt-20 md:mt-28">
          {/* The line */}
          <svg
            data-process-line
            aria-hidden="true"
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-[11px] top-0 h-full w-10 text-charcoal md:left-1/2 md:-translate-x-1/2"
          >
            <path
              d="M20 0 C 34 120, 6 200, 20 300 S 36 480, 18 600 S 4 800, 22 1000"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {steps.map(({ n, title, text, Art }, i) => {
            const right = i % 2 === 1;
            return (
              <li key={n} className="relative grid pb-16 pl-14 last:pb-0 md:grid-cols-2 md:gap-[10vw] md:pb-24 md:pl-0">
                <span
                  data-process-dot
                  aria-hidden="true"
                  className="absolute left-[31px] top-3 size-5 -translate-x-1/2 rounded-full border-2 border-charcoal md:left-1/2"
                />
                <div className={cn("relative", right ? "md:col-start-2" : "md:text-right")}>
                  <div data-reveal="up" className={cn("flex items-end gap-4", !right && "md:flex-row-reverse")}>
                    <span className="display text-[clamp(4rem,9vw,8rem)] leading-[0.8] text-charcoal/15">{n}</span>
                    <div aria-hidden="true" className="pb-2">
                      <Art />
                    </div>
                  </div>
                  <h3 data-reveal="up" className="display mt-4 text-[clamp(2.4rem,4.4vw,4rem)]">
                    {title}
                  </h3>
                  <p data-reveal="up" className={cn("mt-3 max-w-md text-lg leading-relaxed text-charcoal/85", !right && "md:ml-auto")}>
                    {text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
