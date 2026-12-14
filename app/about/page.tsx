import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import About from "@/components/sections/About";
import Why from "@/components/sections/Why";
import FinalCTA from "@/components/sections/FinalCTA";
import { buildMetadata } from "@/lib/metadata";
import { Megaphone } from "@/components/visuals/Illustrations";

export const metadata: Metadata = buildMetadata({
  title: "About Our Creative Studio",
  description:
    "The Content Canvas brings creativity, strategy, technology and execution together — social media, content, brand, Meta Ads, websites and software from one studio.",
  path: "/about",
});

const ways = [
  {
    title: "Monthly partnership",
    text: "Ongoing social media, content and ads, planned a month ahead and reviewed every month. Best when you want a steady, consistent presence.",
  },
  {
    title: "Projects",
    text: "A website, a brand identity, a campaign or a piece of software — scoped up front with a clear start, finish and set of deliverables.",
  },
  {
    title: "Focused sprints",
    text: "A short burst of work for a specific moment: a launch, a content reset, an audit of your channels, or a first version of an idea.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        label="About The Content Canvas"
        title={
          <>
            A studio for brands with something to <span className="editorial normal-case text-terracotta">say.</span>
          </>
        }
        aside={<Megaphone aria-hidden="true" className="ml-auto w-48 -rotate-6 md:w-full" />}
        intro={
          <p>
            We&apos;re a creative marketing and digital experience studio. We help brands find their story, tell it beautifully on social,
            put budget behind what works, and build the websites and tools that carry it.
          </p>
        }
      />
      <About standalone />

      <section aria-labelledby="ways-title" className="bg-parchment py-24 md:py-32">
        <div className="gutter">
          <h2 id="ways-title" data-reveal="split" className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            Ways to work <span className="hl">together</span>
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {ways.map((w, i) => (
              <li key={w.title} data-reveal="paper" data-rot={[-1.5, 1, -0.5][i]} className="bg-ivory p-8 lift">
                <span className="editorial text-2xl text-brick">0{i + 1}</span>
                <h3 className="display mt-4 text-[2.2rem] leading-none">{w.title}</h3>
                <p className="mt-4 leading-relaxed text-charcoal/85">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Why />
      <FinalCTA />
    </>
  );
}
