"use client";
/**
 * SOCIAL UNIVERSE — the feed, exploded onto the canvas.
 * Desktop: the section pins and the rail travels sideways as you scroll; each piece bobs and
 * tilts with the motion. Mobile / reduced motion: a native swipeable rail with snap points.
 * Every tile is a real post from @_thecontentcanvas_, labelled with its format and linking to the
 * post itself. No metrics are shown — ever.
 */
import { useRef } from "react";
import Image from "next/image";
import { Instagram, Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { gsap, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";
import { CurlyArrow, Sparkle } from "@/components/visuals/Doodles";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { getIgPost, type IgPost } from "@/content/instagram";

type Tile =
  | { kind: "post"; post: IgPost; w: string; rot: number; y: string }
  | { kind: "note"; text: string; w: string; rot: number; y: string };

const post = (key: string, w: string, rot: number, y: string): Tile => ({ kind: "post", post: getIgPost(key), w, rot, y });

// Widths are set per format so every post keeps its real ratio.
const tiles: Tile[] = [
  post("better-content", "w-[68vw] md:w-[42vh]", -3, "md:mt-[4vh]"),
  post("coffee-reel", "w-[52vw] md:w-[30vh]", 2, "md:-mt-[6vh]"),
  post("travel-india", "w-[68vw] md:w-[40vh]", -1, "md:mt-[10vh]"),
  { kind: "note", text: `every format,
one voice.`, w: "w-[48vw] md:w-[28vh]", rot: -6, y: "md:-mt-[14vh]" },
  post("mood-board", "w-[84vw] md:w-[78vh]", 2, "md:mt-[4vh]"),
  post("interior-reel", "w-[52vw] md:w-[30vh]", -2, "md:-mt-[8vh]"),
  post("ivf-carousel", "w-[68vw] md:w-[40vh]", 3, "md:mt-[8vh]"),
  post("animation-reel", "w-[80vw] md:w-[62vh]", -2, "md:-mt-[10vh]"),
  post("product-reel", "w-[64vw] md:w-[40vh]", 2, "md:mt-[12vh]"),
  post("creative-web", "w-[84vw] md:w-[74vh]", -1, "md:-mt-[4vh]"),
];

/** A real post in a light Instagram frame: handle on top, post, action row and caption below. */
function PostCard({ post }: { post: IgPost }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="View post"
      className="group/post block bg-bone p-[3.5%] pb-[4.5%] lift"
    >
      <span className="mb-[3%] flex items-center gap-2 text-[0.7rem] font-bold text-charcoal">
        <span className="grid size-6 place-items-center rounded-full bg-ivory font-serif text-[0.7rem] ring-1 ring-terracotta/60">c</span>
        {site.instagram.handle.replace("@", "")}
        <span className="ml-auto rounded-full bg-parchment px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-muted">{post.format}</span>
      </span>
      <span className="relative block overflow-hidden bg-parchment" style={{ aspectRatio: `${post.width} / ${post.height}` }}>
        <Image
          src={post.src}
          alt={post.alt}
          fill
          sizes="(min-width: 768px) 45vh, 80vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-paper)] group-hover/post:scale-[1.03]"
        />
      </span>
      <span className="mt-[3%] flex items-center gap-3 text-charcoal/80" aria-hidden="true">
        <Heart className="size-4" />
        <MessageCircle className="size-4" />
        <Send className="size-4" />
        <Bookmark className="ml-auto size-4" />
      </span>
      <span className="mt-2 line-clamp-2 block text-[0.78rem] leading-snug text-charcoal/85">
        <b className="font-bold">{site.instagram.handle.replace("@", "")}</b> {post.caption}
      </span>
      <span className="sr-only"> — view this {post.format.toLowerCase()} on Instagram (opens in a new tab)</span>
    </a>
  );
}

export default function SocialUniverse() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = section.current;
    const rail = track.current;
    if (!el || !rail) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => rail.scrollWidth - window.innerWidth;
      const tween = gsap.to(rail, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // Pieces bob and tilt as they travel — tied to the rail, not to time.
      // GSAP owns rotation here, so drop the static CSS tilt used on mobile.
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]", rail);
      tiles.forEach((t) => (t.style.rotate = "0deg"));
      tiles.forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { yPercent: i % 2 ? 8 : -8, rotation: Number(tile.dataset.rot) - 4 },
          {
            yPercent: i % 2 ? -8 : 8,
            rotation: Number(tile.dataset.rot) + 4,
            ease: "none",
            scrollTrigger: { trigger: tile, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          },
        );
      });
      return () => {
        tiles.forEach((t) => (t.style.rotate = `${t.dataset.rot}deg`));
        ScrollTrigger.refresh();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-labelledby="social-title" className="relative overflow-clip bg-parchment md:h-[100svh]">
      <div className="absolute inset-0 opacity-30 mix-blend-multiply [background-image:var(--grain)]" aria-hidden="true" />
      <div
        ref={track}
        role="region"
        aria-label="Posts and reels from our Instagram — scroll horizontally"
        tabIndex={0}
        className="no-scrollbar relative flex h-full snap-x snap-mandatory items-center gap-[6vw] overflow-x-auto px-[var(--gutter)] py-24 md:snap-none md:gap-[5vw] md:overflow-visible md:py-0"
      >
        {/* Intro panel */}
        <div className="flex w-[84vw] shrink-0 snap-start flex-col justify-center md:w-[42vw]">
          <p className="eyebrow flex items-center gap-3">
            <span className="editorial text-base normal-case tracking-normal">(04)</span>
            <span aria-hidden="true" className="h-px w-10 bg-current opacity-50" /> The social universe
          </p>
          <h2 id="social-title" className="display mt-6 text-[clamp(3.4rem,8.5vw,8rem)]">
            Straight from <span className="text-terracotta">the feed.</span>
            <br />
            Built for the <span className="hl">thumb-stop.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/85">
            We think in squares, slides and nine-sixteenths. These are real posts, carousels and reels from our Instagram — tap any of
            them to see it in the wild.
          </p>
          <p className="font-hand mt-6 flex items-center gap-2 text-2xl text-terracotta">
            keep scrolling <CurlyArrow className="w-16 -rotate-[30deg]" strokeWidth={2.6} aria-hidden="true" />
          </p>
        </div>

        {tiles.map((t, i) => (
          <figure key={i} data-tile data-rot={t.rot} className={cn("relative shrink-0 snap-center", t.w, t.y)} style={{ rotate: `${t.rot}deg` }}>
            {t.kind === "post" && <PostCard post={t.post} />}
            {t.kind === "note" && (
              <div className="relative bg-mustard p-6 lift" aria-hidden="true">
                <span className="tape absolute -top-3 left-6 h-6 w-16 -rotate-6" />
                <p className="font-hand whitespace-pre-line text-[clamp(1.8rem,3.4vh,2.4rem)] leading-tight text-charcoal">{t.text}</p>
                <Sparkle className="mt-3 w-8 text-terracotta" strokeWidth={3} />
              </div>
            )}
            {t.kind === "post" && (
              <figcaption className="eyebrow mt-4 flex items-center gap-2 text-muted">
                <span className="size-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                {t.post.label}
              </figcaption>
            )}
          </figure>
        ))}

        {/* Instagram CTA */}
        <div className="flex w-[84vw] shrink-0 snap-center flex-col items-start justify-center md:w-[40vw] md:pr-[6vw]">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Follow"
            className="group block"
          >
            <span className="flex items-center gap-3 text-terracotta">
              <Instagram className="size-8" aria-hidden="true" />
              <span className="eyebrow">Follow the canvas</span>
            </span>
            <span className="display mt-4 block text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.9] [overflow-wrap:anywhere]">
              <span className="bg-[linear-gradient(var(--color-mustard),var(--color-mustard))] bg-[length:100%_0.35em] bg-[position:0_88%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_0.9em]">
                {site.instagram.handle}
              </span>
            </span>
            <span className="mt-4 block max-w-sm text-charcoal/85">
              Where most of our ideas show up first. Come say hi.<span className="sr-only"> (opens Instagram in a new tab)</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
