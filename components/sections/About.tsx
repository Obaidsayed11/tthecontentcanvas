import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { Eye, Lightbulb, Phone, PointingHand } from "@/components/visuals/Illustrations";
import { Underline } from "@/components/visuals/Doodles";
import { cn } from "@/lib/utils";

const pillars = [
  { word: "Creativity", note: "Ideas with a point of view — the kind people remember and repeat.", Icon: Lightbulb, tone: "text-charcoal" },
  { word: "Strategy", note: "Every post, ad and page tied to who you're for and what you need.", Icon: Eye, tone: "text-terracotta" },
  { word: "Technology", note: "Websites and software engineered as carefully as they're designed.", Icon: Phone, tone: "text-charcoal" },
  { word: "Execution", note: "Consistent, on-time delivery. Ideas only count once they're live.", Icon: PointingHand, tone: "text-terracotta" },
];

/** Editorial "about" spread: headline, drop-cap story, pull quote, and the four pillars as type. */
export default function About({ standalone = false }: { standalone?: boolean }) {
  return (
    <section aria-labelledby="about-title" className="relative py-24 md:py-36">
      <div className="gutter">
        <SectionLabel index="05">About the studio</SectionLabel>
        <h2 id="about-title" className="mt-6 max-w-[14ch] display text-[clamp(3.2rem,8.6vw,8.4rem)] md:max-w-none">
          <span data-reveal="split" className="block">
            We don&apos;t just create content.
          </span>
          <span data-reveal="up" data-delay="0.2" className="mt-2 block">
            We create{" "}
            <span className="relative inline-block editorial normal-case text-terracotta">
              connections.
              <Underline data-reveal="draw" data-delay="0.6" className="absolute -bottom-[0.06em] left-0 h-[0.2em] w-full text-mustard" strokeWidth={4} />
            </span>
          </span>
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-charcoal/90 md:col-span-6 md:col-start-2">
            <p
              data-reveal="up"
              className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[5.2rem] first-letter:leading-[0.75] first-letter:text-terracotta"
            >
              Attention is earned in a second. Trust is earned over months. We work on both — the idea that makes someone stop scrolling,
              and the steady, strategic presence that makes them come back.
            </p>
            <p data-reveal="up">
              Strategy, design, advertising and development sit together here. The thinking behind your brand is the same thinking behind
              your posts, your ads and your website, so the story never gets lost between teams or tools.
            </p>
            <p data-reveal="up">
              We like brands with something to say, and we like helping them say it clearly, beautifully and often.
            </p>
            {!standalone && (
              <div data-reveal="up" className="pt-2">
                <Button href="/about" variant="outline">
                  More about us
                </Button>
              </div>
            )}
          </div>
          <blockquote data-reveal="paper" data-rot="2" className="relative self-start bg-mustard p-8 md:col-span-4 md:col-start-9 md:p-10">
            <span className="tape absolute -top-3 left-8 h-6 w-20 -rotate-3" aria-hidden="true" />
            <p className="font-serif text-[clamp(1.8rem,2.6vw,2.5rem)] font-medium leading-[1.1] text-charcoal">
              “Good content is a conversation, not an announcement.”
            </p>
            <footer className="eyebrow mt-6 text-charcoal/80">— How we work</footer>
          </blockquote>
        </div>

        <ul className="mt-24 border-t border-charcoal/15 md:mt-32">
          {pillars.map(({ word, note, Icon, tone }, i) => (
            <li
              key={word}
              data-reveal="up"
              className="group grid items-center gap-4 border-b border-charcoal/15 py-6 md:grid-cols-12 md:py-4"
            >
              <span className={cn("display flex items-baseline gap-[0.2em] text-[clamp(3rem,10vw,9.5rem)] md:col-span-8", tone)}>
                {i > 0 && <span className="editorial text-[0.5em] text-charcoal/40">+</span>}
                <span className="transition-transform duration-700 ease-[var(--ease-paper)] group-hover:translate-x-4">{word}</span>
              </span>
              <span className="flex items-center gap-5 md:col-span-4">
                <Icon className="w-14 shrink-0 transition-transform duration-700 ease-[var(--ease-paper)] group-hover:-rotate-12 group-hover:scale-110 md:w-16" />
                <span className="text-base leading-snug text-charcoal/85">{note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
