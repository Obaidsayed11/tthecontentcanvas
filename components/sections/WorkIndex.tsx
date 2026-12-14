"use client";
/**
 * Portfolio index with category filters. Every project is server-rendered (crawlable);
 * filtering only toggles visibility, and the list re-flows with a FLIP-style layout animation.
 */
import { useMemo, useState } from "react";
import { LayoutGroup, motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Project } from "@/content/work";
import ProjectCard from "@/components/ui/ProjectCard";
import { cn } from "@/lib/utils";

export default function WorkIndex({ projects, categories }: { projects: Project[]; categories: readonly string[] }) {
  const [filter, setFilter] = useState<string>("All");
  const reduce = useReducedMotion();
  const available = useMemo(() => ["All", ...categories.filter((c) => projects.some((p) => p.category === c))], [categories, projects]);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2">
        {available.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "min-h-11 shrink-0 rounded-full border px-5 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300",
              filter === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/25 hover:border-charcoal",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <LayoutGroup>
        <ul className="mt-14 grid gap-x-[4vw] gap-y-20 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(i % 2 === 1 && "md:mt-[14vh]")}
              >
                <ProjectCard
                  project={p}
                  index={projects.indexOf(p)}
                  headingLevel="h2"
                  reveal={false}
                  aspect={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </LayoutGroup>
    </div>
  );
}
