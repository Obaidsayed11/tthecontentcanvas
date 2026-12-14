import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/work";
import { cn } from "@/lib/utils";
import WorkFrame from "@/components/visuals/WorkFrame";

/**
 * A portfolio entry as an editorial spread: framed visual, then index, title, client and services.
 * The whole entry is one link (one tab stop); the cursor turns into a "View case" blob.
 */
export default function ProjectCard({
  project,
  index,
  aspect = "aspect-[5/4]",
  headingLevel = "h3",
  className,
  sizes,
  reveal = true,
}: {
  project: Project;
  index: number;
  aspect?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
  sizes?: string;
  /** Scroll-reveal via MotionDirector. Disable for cards mounted after load (e.g. filtered lists). */
  reveal?: boolean;
}) {
  const Heading = headingLevel;
  const placeholder = project.status === "placeholder";
  return (
    <article className={cn("group relative", className)}>
      <Link
        href={`/work/${project.slug}`}
        data-cursor={placeholder ? "Soon" : "View case"}
        className="block focus-visible:outline-offset-8"
      >
        <div data-reveal={reveal ? "clip" : undefined} className="relative">
          <WorkFrame project={project} className={cn("w-full", aspect)} sizes={sizes} />
          {placeholder && (
            <span className="absolute left-4 top-4 rounded-full border border-dashed border-charcoal/50 bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-charcoal">
              Placeholder · case study coming soon
            </span>
          )}
        </div>
        <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-2">
          <span className="editorial pt-1 text-lg text-brick">({String(index + 1).padStart(2, "0")})</span>
          <div>
            <Heading className="display text-[clamp(1.8rem,3vw,2.75rem)] leading-[0.95]">
              <span className="bg-[linear-gradient(var(--color-mustard),var(--color-mustard))] bg-[length:0%_38%] bg-[position:0_88%] bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-paper)] group-hover:bg-[length:100%_38%]">
                {project.title}
              </span>
            </Heading>
            <p className="mt-2 text-sm font-semibold text-muted">
              {project.client} <span aria-hidden="true">·</span> {project.category}
            </p>
            <p className="mt-1 text-sm text-muted">{project.services.join(" / ")}</p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-6 transition-transform duration-500 ease-[var(--ease-paper)] group-hover:rotate-45"
          />
        </div>
      </Link>
    </article>
  );
}
