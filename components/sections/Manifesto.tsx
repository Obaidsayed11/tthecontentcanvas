import Marquee from "@/components/ui/Marquee";
import SectionLabel from "@/components/ui/SectionLabel";
import Poster from "@/components/visuals/Poster";
import { Underline, SwoopArrow } from "@/components/visuals/Doodles";
import { Lightbulb, Phone } from "@/components/visuals/Illustrations";

/**
 * Two crossing tape bands, then the studio's thesis inks itself in as you read.
 */
export default function Manifesto() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="relative overflow-clip pb-28 pt-10 md:pb-40">
      {/* Crossing tapes */}
      <div aria-hidden="true" className="relative -mx-4 h-[9.5rem] md:h-[12rem]">
        <Marquee
          items={["Content", "Strategy", "Growth", "Content", "Strategy", "Growth"]}
          separator="›"
          className="absolute inset-x-0 top-8 -rotate-[2.5deg] bg-mustard py-3 display text-[clamp(2rem,5vw,4.25rem)] text-charcoal md:top-10"
          speed={30}
        />
        <Marquee
          items={["Social media", "Reels", "Carousels", "Brand strategy", "Meta Ads", "Websites", "Software"]}
          separator="✦"
          className="absolute inset-x-0 top-12 rotate-[1.8deg] bg-charcoal py-2.5 font-serif text-[clamp(1.3rem,2.6vw,2.2rem)] italic text-ivory md:top-16"
          speed={44}
          reverse
        />
      </div>

      <div className="gutter relative mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">The idea</SectionLabel>
          <p data-reveal="up" className="font-hand mt-6 max-w-[14rem] text-2xl leading-snug text-terracotta">
            the website is the canvas — so we made it one.
          </p>
        </div>
        <div className="relative md:col-span-9">
          <h2 id="manifesto-title" className="sr-only">
            What The Content Canvas does
          </h2>
          <p
            data-scrub
            className="font-serif text-[clamp(2rem,4.6vw,4.4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-charcoal"
          >
            Every brand has a story. We give it a canvas — the ideas, the content, the campaigns and the code that turn a passing
            scroll into a real connection. Creative enough to be noticed. Strategic enough to matter. Built well enough to last.
          </p>
          <Underline data-reveal="draw" className="mt-4 h-5 w-[min(28rem,70%)] text-terracotta" strokeWidth={3} />
        </div>
      </div>

      {/* Floating cut-outs */}
      <div aria-hidden="true" className="pointer-events-none">
        <div data-parallax="0.35" className="absolute -left-6 bottom-6 hidden w-[11vw] md:block">
          <div data-reveal="paper" data-rot="-8">
            <Poster variant="carousel" tone="mustard" headline="What is *digital* marketing?" className="aspect-[4/5] w-full lift" compact />
          </div>
        </div>
        <div data-parallax="-0.25" className="absolute right-[3vw] top-[13rem] hidden w-[7vw] lg:block">
          <Lightbulb className="w-full -rotate-12" />
        </div>
        <div data-parallax="0.2" className="absolute bottom-4 right-[18vw] hidden w-[5vw] md:block">
          <Phone className="w-full rotate-12" />
        </div>
        <SwoopArrow data-reveal="draw" className="absolute bottom-12 left-[16vw] hidden w-40 text-charcoal/70 md:block" />
      </div>
    </section>
  );
}
