import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import WorkIndex from "@/components/sections/WorkIndex";
import FinalCTA from "@/components/sections/FinalCTA";
import { projects, workCategories } from "@/content/work";
import { buildMetadata } from "@/lib/metadata";
import { ScribbleCircle } from "@/components/visuals/Doodles";

export const metadata: Metadata = buildMetadata({
  title: "Work — Social, Campaigns & Websites",
  description:
    "Selected work from The Content Canvas: Instagram post series, carousels, reels, campaigns, Meta Ads creatives, websites and digital products.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }]}
        label="Portfolio & case studies"
        title={
          <>
            Selected <span className="editorial normal-case text-terracotta">work.</span>
          </>
        }
        aside={
          <div className="relative">
            <p className="text-lg leading-relaxed text-charcoal/85">
              Posts, carousels, campaigns, websites and products — each built around one clear idea.
            </p>
            <ScribbleCircle aria-hidden="true" data-reveal="draw" className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] text-mustard" />
          </div>
        }
      />
      <section aria-label="Projects" className="gutter pb-28 md:pb-40">
        <WorkIndex projects={projects} categories={workCategories} />
      </section>
      <FinalCTA />
    </>
  );
}
