import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import WorkFrame from "@/components/visuals/WorkFrame";
import Poster from "@/components/visuals/Poster";
import FinalCTA from "@/components/sections/FinalCTA";
import JsonLd from "@/components/seo/JsonLd";
import { getProject, projects } from "@/content/work";
import { getIgPost } from "@/content/instagram";
import { getService, services } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";
import { creativeWorkSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title} — Case Study`,
    description: p.summary,
    path: `/work/${p.slug}`,
    // Placeholder case studies stay out of search until real work is added.
    noindex: p.status === "placeholder",
  });
}

/** Map free-text service names to service pages for internal linking. */
const serviceFor = (category: string) => {
  const map: Record<string, string> = {
    "Social media design": "social-media-management",
    "Instagram carousels": "content-creation",
    Reels: "content-creation",
    Branding: "brand-strategy",
    "Meta Ads creatives": "meta-ads",
    "Website development": "web-development",
    "Digital products": "software-solutions",
  };
  return getService(map[category] ?? "") ?? services[0];
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const placeholder = project.status === "placeholder";
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const service = serviceFor(project.category);
  const gallery: { src: string; alt: string; width: number; height: number; label?: string }[] | undefined =
    project.gallery ??
    project.prints?.map((k) => {
      const p = getIgPost(k);
      return { src: p.src, alt: p.alt, width: p.width, height: p.height, label: p.label };
    });

  return (
    <>
      {!placeholder && <JsonLd data={creativeWorkSchema({ ...project, images: gallery?.map((g) => g.src), sameAs: project.instagramUrl })} />}
      <article>
        <PageHero
          crumbs={[
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]}
          label={`${project.category}${project.year ? ` · ${project.year}` : ""}`}
          title={project.title}
          className="[&_h1]:text-[clamp(3rem,8.4vw,8rem)]"
        />

        {placeholder && (
          <div className="gutter -mt-6 mb-12">
            <p className="rounded-sm border-2 border-dashed border-brick/50 bg-bone p-5 text-sm font-semibold text-brick">
              This case study is a placeholder. It is reserved for upcoming client work and is hidden from search engines until real
              visuals and details are added in <code className="font-mono">content/work.ts</code>.
            </p>
          </div>
        )}

        {/* Facts */}
        <dl className="gutter grid gap-6 border-y border-charcoal/15 py-8 sm:grid-cols-3">
          <div>
            <dt className="eyebrow text-muted">Client</dt>
            <dd className="mt-2 font-semibold">{project.client}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Category</dt>
            <dd className="mt-2 font-semibold">{project.category}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Services</dt>
            <dd className="mt-2 font-semibold">{project.services.join(", ")}</dd>
          </div>
        </dl>

        {/* Lead visual */}
        <div className="gutter mt-12 md:mt-16">
          <div data-reveal="clip">
            <WorkFrame project={project} className="aspect-[4/5] w-full sm:aspect-[16/10]" sizes="100vw" priority />
          </div>
        </div>

        {/* Story */}
        <div className="gutter mt-20 grid gap-14 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="eyebrow text-brick">Overview</h2>
            <p data-reveal="up" className="mt-4 font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-[1.15]">
              {project.summary}
            </p>
            {project.instagramUrl && (
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow mt-8 inline-flex items-center gap-2 border-b-2 border-mustard pb-1 hover:text-brick"
              >
                See it on Instagram <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="space-y-14 md:col-span-7 md:col-start-6">
            {project.challenge && (
              <section data-reveal="up">
                <h2 className="display text-4xl">The challenge</h2>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{project.challenge}</p>
              </section>
            )}
            {project.idea && (
              <section data-reveal="up">
                <h2 className="display text-4xl">
                  The <span className="hl">idea</span>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{project.idea}</p>
              </section>
            )}
            {project.execution && (
              <section data-reveal="up">
                <h2 className="display text-4xl">The execution</h2>
                <ol className="mt-6 space-y-5">
                  {project.execution.map((e, i) => (
                    <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-charcoal/15 pt-5 text-lg leading-relaxed">
                      <span className="editorial text-xl text-brick">0{i + 1}</span>
                      <span className="text-charcoal/85">{e}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {project.results && project.results.length > 0 && (
              <section data-reveal="up">
                <h2 className="display text-4xl">Results</h2>
                <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                  {project.results.map((r) => (
                    <div key={r.label} className="border-t-2 border-charcoal pt-4">
                      <dt className="text-sm font-semibold text-muted">{r.label}</dt>
                      <dd className="display mt-2 text-5xl">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {placeholder && (
              <section className="space-y-4 text-charcoal/70">
                <h2 className="display text-4xl text-charcoal">To be added</h2>
                <p>The challenge · the idea · the execution · visuals · results (only if verifiable).</p>
              </section>
            )}
          </div>
        </div>

        {/* Gallery: real images when supplied, otherwise format studies of the poster */}
        <div className="gutter mt-24 md:mt-32">
          <h2 className="eyebrow text-brick">{gallery?.length ? "From the feed" : "Format studies"}</h2>
          <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery?.length
              ? gallery.map((g) => (
                  <figure key={g.src} data-reveal="up" className={g.width / g.height > 1.4 ? "sm:col-span-2" : undefined}>
                    <div className="relative overflow-hidden bg-parchment lift">
                      <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                    </div>
                    {g.label && (
                      <figcaption className="eyebrow mt-3 flex items-center gap-2 text-muted">
                        <span className="size-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                        {g.label}
                      </figcaption>
                    )}
                  </figure>
                ))
              : (["parchment", "charcoal", "sage"] as const).map((tone, i) => (
                  <div key={tone} data-reveal="paper" data-rot={i - 1} aria-hidden="true">
                    <Poster {...project.poster} tone={project.poster.tone === tone ? "mustard" : tone} className="aspect-[4/5] w-full lift" />
                  </div>
                ))}
          </div>
        </div>
      </article>

      {/* Related service + next project */}
      <nav aria-label="More" className="gutter mt-28 grid gap-px overflow-hidden bg-charcoal/15 md:mt-36 md:grid-cols-2">
        <Link href={`/services/${service.slug}`} className="group bg-ivory p-8 transition-colors hover:bg-parchment md:p-12">
          <span className="eyebrow text-muted">Related service</span>
          <span className="display mt-4 flex items-center justify-between gap-4 text-[clamp(2rem,3.6vw,3.4rem)]">
            {service.title}
            <ArrowUpRight aria-hidden="true" className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group bg-ivory p-8 transition-colors hover:bg-parchment md:p-12">
          <span className="eyebrow text-muted">Next project</span>
          <span className="display mt-4 flex items-center justify-between gap-4 text-[clamp(2rem,3.6vw,3.4rem)]">
            {next.title}
            <ArrowUpRight aria-hidden="true" className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </Link>
      </nav>
      <div className="h-24 md:h-32" />
      <FinalCTA />
    </>
  );
}
