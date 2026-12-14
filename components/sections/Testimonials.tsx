"use client";
/**
 * TESTIMONIALS — one quote at a time, set large like a magazine pull-quote.
 * Entries flagged `placeholder` render with an unmistakable dashed "Placeholder" label
 * so nothing invented can ever pass as a real client quote.
 */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  if (!items.length) return null;
  const t = items[i];
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <section aria-labelledby="voices-title" className="relative overflow-clip py-24 md:py-36">
      <div className="gutter grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="08">Kind words</SectionLabel>
          <h2 id="voices-title" className="display mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">
            In their <span className="editorial normal-case text-terracotta">words.</span>
          </h2>
          {items.length > 1 && (
            <div className="mt-8 flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-charcoal transition-colors hover:bg-charcoal hover:text-ivory">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-charcoal transition-colors hover:bg-charcoal hover:text-ivory">
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
              <span className="eyebrow ml-2 text-muted" aria-live="polite">
                {i + 1} / {items.length}
              </span>
            </div>
          )}
        </div>

        <div className="relative md:col-span-9">
          <span aria-hidden="true" className="absolute -left-2 -top-16 select-none font-serif text-[14rem] leading-none text-mustard md:-top-24 md:text-[20rem]">
            “
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={i}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: 1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={cn("relative", t.placeholder && "rounded-sm border-2 border-dashed border-charcoal/30 p-6 md:p-10")}
            >
              {t.placeholder && (
                <span className="absolute -top-3.5 left-6 bg-ivory px-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brick">
                  Placeholder — replace with a real client testimonial
                </span>
              )}
              <blockquote className={cn("font-serif text-[clamp(1.9rem,4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.01em]", t.placeholder && "text-charcoal/60")}>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-12 bg-charcoal" />
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-sm text-muted">
                    {t.role}, {t.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
