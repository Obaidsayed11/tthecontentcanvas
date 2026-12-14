import { publishedProjects } from "@/content/work";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { CurlyArrow, ScribbleCircle } from "@/components/visuals/Doodles";
import { pad2 } from "@/lib/utils";

/**
 * Selected work — an asymmetric, magazine-style spread rather than a grid of cards.
 * The last slot is an open invitation instead of a fake project.
 */
export default function SelectedWork() {
  const [a, b, c, d] = publishedProjects;
  return (
    <section aria-labelledby="work-title" className="relative bg-bone py-24 md:py-36">
      <div className="gutter">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="02">Selected work</SectionLabel>
            <h2 id="work-title" className="display mt-6 text-[clamp(4rem,14vw,13rem)]">
              <span data-reveal="split" className="block">
                Work that
              </span>
              <span data-reveal="up" data-delay="0.15" className="block pl-[8vw]">
                gets{" "}
                <span className="relative inline-block">
                  saved.
                  <ScribbleCircle data-reveal="draw" data-delay="0.5" className="absolute -inset-x-[8%] -inset-y-[12%] h-[124%] w-[116%] text-terracotta" strokeWidth={2.5} />
                </span>
              </span>
            </h2>
          </div>
          <div className="md:col-span-4 md:pb-6">
            <p data-reveal="up" className="max-w-sm text-lg leading-relaxed text-charcoal/85">
              Posts, carousels, reels and brand identities — straight from our feed, each one built around a single clear idea and
              designed to look like nobody else&rsquo;s.
            </p>
            <p data-reveal="up" className="mt-5 eyebrow text-muted">
              {pad2(publishedProjects.length)} projects · from our feed &amp; studio
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-x-[4vw] gap-y-20 md:mt-24 md:grid-cols-12">
          {a && <ProjectCard project={a} index={0} className="md:col-span-7" aspect="aspect-[5/4]" sizes="(min-width: 768px) 58vw, 100vw" />}
          {b && (
            <ProjectCard project={b} index={1} className="md:col-span-5 md:mt-[22vh]" aspect="aspect-[4/5]" sizes="(min-width: 768px) 42vw, 100vw" />
          )}
          {c && <ProjectCard project={c} index={2} className="md:col-span-5" aspect="aspect-[4/5]" sizes="(min-width: 768px) 42vw, 100vw" />}
          {d && (
            <ProjectCard project={d} index={3} className="md:col-span-7 md:mt-[18vh]" aspect="aspect-[5/4]" sizes="(min-width: 768px) 58vw, 100vw" />
          )}

          {/* Open slot */}
          <div className="relative flex flex-col justify-center md:col-span-6 md:col-start-4">
            <p data-reveal="split" className="font-serif text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-[1.05]">
              Your brand could be the <em className="hl">next story</em> on this canvas.
            </p>
            <div data-reveal="up" className="mt-8 flex flex-wrap gap-3">
              <Button href="/work" variant="ink">
                See all work
              </Button>
              <Button href="/contact" variant="outline">
                Start a project
              </Button>
            </div>
            <CurlyArrow data-reveal="draw" className="absolute -left-28 top-0 hidden w-28 rotate-[200deg] text-charcoal/60 md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
