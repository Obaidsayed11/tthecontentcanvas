"use client";
/**
 * SERVICES — an index of six services beside a live "stage".
 * Hover (desktop), focus (keyboard) or tap (touch) selects a service; the stage swaps to that
 * service's own visual world with a paper-wipe. On small screens the list becomes an accordion
 * with the visual inline, so nothing depends on hover.
 */
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Service } from "@/content/services";
import ServiceVisualStage from "@/components/visuals/ServiceVisuals";
import { cn } from "@/lib/utils";

type Item = Pick<Service, "slug" | "number" | "title" | "visual" | "kicker" | "summary" | "includes">;

export default function ServicesExplorer({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = items[active];

  const wipe = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { clipPath: "inset(100% 0% 0% 0%)" },
        animate: { clipPath: "inset(0% 0% 0% 0%)" },
        exit: { clipPath: "inset(0% 0% 100% 0%)" },
      };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-[4vw]">
      {/* Index */}
      <ol className="lg:col-span-6" onPointerLeave={undefined}>
        {items.map((s, i) => {
          const isActive = i === active;
          return (
            <li key={s.slug} className="border-t border-ivory/15 last:border-b">
              <h3>
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`svc-panel-${s.slug}`}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex w-full items-baseline gap-4 py-5 text-left md:gap-6 md:py-6"
                >
                  <span className={cn("editorial w-8 shrink-0 text-lg transition-colors", isActive ? "text-mustard" : "text-ivory/60")}>
                    {s.number}
                  </span>
                  <span
                    className={cn(
                      "display flex-1 text-[clamp(2.1rem,3.9vw,3.8rem)] transition-[color,transform] duration-500 ease-[var(--ease-paper)]",
                      isActive ? "translate-x-2 text-ivory" : "text-ivory/45 group-hover:text-ivory/80",
                    )}
                  >
                    {s.title}
                  </span>
                  <Plus
                    aria-hidden="true"
                    className={cn("size-6 shrink-0 self-center transition-transform duration-500 lg:hidden", isActive && "rotate-45 text-mustard")}
                  />
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn("hidden size-7 shrink-0 self-center transition-all duration-500 lg:block", isActive ? "rotate-45 text-mustard opacity-100" : "opacity-0")}
                  />
                </button>
              </h3>

              {/* Mobile / tablet inline panel */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    id={`svc-panel-${s.slug}`}
                    className="overflow-hidden lg:hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="pb-8">
                      <ServiceVisualStage visual={s.visual} className="aspect-square w-full sm:aspect-[4/3]" />
                      <ServiceCopy service={s} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>

      {/* Desktop stage */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)]" aria-live="polite">
          <div className="relative aspect-square w-full">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={current.slug}
                className="absolute inset-0"
                {...wipe}
                transition={{ duration: reduce ? 0.01 : 0.8, ease: [0.65, 0, 0.35, 1] }}
              >
                <ServiceVisualStage visual={current.visual} className="size-full" />
              </motion.div>
            </AnimatePresence>
            <span className="eyebrow absolute -top-7 left-0 text-ivory/70">
              {current.number} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
          <ServiceCopy service={current} />
        </div>
      </div>
    </div>
  );
}

function ServiceCopy({ service }: { service: Item }) {
  return (
    <div className="mt-6">
      <p className="editorial text-2xl leading-snug text-mustard md:text-[1.7rem]">{service.kicker}</p>
      <p className="mt-3 max-w-xl leading-relaxed text-ivory/85">{service.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {service.includes.slice(0, 5).map((inc) => (
          <li key={inc.title} className="rounded-full border border-ivory/25 px-3 py-1.5 text-xs font-semibold text-ivory/90">
            {inc.title}
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${service.slug}`}
        className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-ivory"
      >
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:0%_1px]">
          Explore {service.title}
        </span>
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-45" />
      </Link>
    </div>
  );
}
