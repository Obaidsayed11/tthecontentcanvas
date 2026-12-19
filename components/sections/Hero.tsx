"use client";
/**
 * HERO — "The canvas composes itself."
 * The headline rises line by line (CSS, so it paints before JS), a highlighter swipes behind
 * the last word, then cut-out pieces of the brand's world drop onto the canvas and settle.
 * Pieces respond to the pointer by depth; on scroll the type drifts apart like loose paper.
 */
import { useRef } from "react";
import { gsap, useIsoLayoutEffect, prefersReducedMotion, isFinePointer } from "@/lib/gsap";
import Image from "next/image";
import { getIgPost } from "@/content/instagram";
import { SwoopArrow, Sparkle, Stamp, DownArrow, Burst } from "@/components/visuals/Doodles";
import { Megaphone } from "@/components/visuals/Illustrations";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

const WORDS = ["ignore.", "forget.", "skip.", "miss."];

// Real posts from the studio's Instagram, placed as prints on the canvas.
const heroPost = getIgPost("better-content");
const heroReel = getIgPost("coffee-reel");
const heroSquare = getIgPost("product-reel");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]");
      const doodles = gsap.utils.toArray<SVGElement>("[data-hero-draw] path");
      const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");

      if (reduced) {
        gsap.set([...pieces, ...fades, "[data-hero-draw]"], { autoAlpha: 1 });
        return;
      }

      // 1 · Pieces drop in and settle at their resting angle.
      const intro = gsap.timeline({ delay: 0.35 });
      intro
        .fromTo(
          pieces,
          {
            autoAlpha: 0,
            y: () => gsap.utils.random(140, 260),
            rotation: () => gsap.utils.random(-28, 28),
            scale: 0.82,
          },
          {
            autoAlpha: 1,
            y: 0,
            rotation: (_i, t: HTMLElement) => Number(t.dataset.rot || 0),
            scale: 1,
            duration: 1.5,
            stagger: { each: 0.09, from: "random" },
          },
        )
        .set("[data-hero-draw]", { autoAlpha: 1 }, 0.6)
        .fromTo(doodles, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, stagger: 0.12, ease: "power2.inOut" }, 0.7)
        .fromTo(fades, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.9);

      // 2 · Rotating final word.
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      gsap.set(words.slice(1), { yPercent: 110 });
      const cycle = gsap.timeline({ repeat: -1, delay: 3 });
      words.forEach((w, i) => {
        const next = words[(i + 1) % words.length];
        cycle
          .to(w, { yPercent: -110, duration: 0.7, ease: "ink" }, `+=1.8`)
          .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "ink", immediateRender: false }, "<");
      });

      // 3 · Scroll: kinetic type drifts apart, pieces float away by depth.
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: 0.8 };
      gsap.to("[data-line='1']", { xPercent: -10, ease: "none", scrollTrigger: st });
      gsap.to("[data-line='2']", { xPercent: 8, ease: "none", scrollTrigger: st });
      gsap.to("[data-line='3']", { xPercent: -5, ease: "none", scrollTrigger: st });
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((p) => {
        gsap.to(p, { yPercent: -Number(p.dataset.depth) * 60, ease: "none", scrollTrigger: st });
      });
      gsap.to("[data-stamp]", { rotation: 200, ease: "none", scrollTrigger: st });

      // 4 · Pointer parallax by depth (desktop only).
      if (isFinePointer()) {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((p) => ({
          d: Number(p.dataset.depth),
          x: gsap.quickTo(p, "x", { duration: 1.2, ease: "power3" }),
          y: gsap.quickTo(p, "y", { duration: 1.2, ease: "power3" }),
        }));
        const onMove = (e: PointerEvent) => {
          const mx = e.clientX / window.innerWidth - 0.5;
          const my = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(mx * l.d * 48);
            l.y(my * l.d * 36);
          });
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-clip pt-[calc(var(--header-h)+1.5rem)]"
    >
      {/* Meta row */}
      <div className="gutter flex items-start justify-between gap-6 text-charcoal/80">
        <p data-hero-fade data-reveal="manual" className="eyebrow max-w-[16rem] leading-relaxed">
          Creative marketing studio
          <span className="text-terracotta"> + </span>
          digital experience studio
        </p>
        <p data-hero-fade data-reveal="manual" className="motto hidden text-right text-[0.78rem] tracking-[0.24em] xl:block">
          {site.motto}
        </p>
      </div>

      {/* Headline */}
      <div className="gutter relative z-10 mt-[6vh] md:mt-[4vh]">
        <h1 id="hero-title" aria-label="We make brands hard to ignore." className="display text-[clamp(3.6rem,17.5vw,6.5rem)] text-charcoal md:text-[clamp(5rem,11.2vw,13.5rem)]">
          <span data-line="1" className="hero-line line-mask block" style={{ ["--i" as string]: 0 }}>
            <span className="inline-block">We make</span>
          </span>
          <span data-line="2" className="hero-line line-mask block pl-[12vw] md:pl-[17vw]" style={{ ["--i" as string]: 1 }}>
            <span className="inline-block">
              brands
              <span aria-hidden="true" className="editorial ml-[0.12em] align-top text-[0.22em] normal-case leading-none tracking-normal text-terracotta">
                (yours too)
              </span>
            </span>
          </span>
          <span data-line="3" className="hero-line line-mask block" style={{ ["--i" as string]: 2 }}>
            <span className="flex flex-wrap items-end gap-x-[0.18em]">
              <span>Hard to</span>
              <span className="relative isolate inline-grid overflow-clip px-[0.08em] text-charcoal">
                <span aria-hidden="true" className="hero-marker absolute inset-x-0 bottom-[0.06em] top-[0.12em] -z-10 -skew-x-6 bg-mustard" />
                {WORDS.map((w, i) => (
                  <span key={w} data-word style={{ gridArea: "1 / 1" }} aria-hidden={i === 0 ? undefined : true}>
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* Collage — decorative, composed around the type */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* Feature post (real) */}
        <div data-depth="1.2" className="absolute right-[3vw] top-[17vh] w-[30vw] md:right-[6vw] md:top-[15vh] md:w-[19vw]">
          <div data-piece data-rot="5" data-reveal="manual" className="relative">
            <span className="tape absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3" />
            <Image
              src={heroPost.src}
              alt=""
              width={heroPost.width}
              height={heroPost.height}
              priority
              sizes="(min-width: 768px) 19vw, 30vw"
              className="block h-auto w-full bg-bone p-[3%] lift"
            />
          </div>
        </div>
        {/* Reel (real) */}
        <div data-depth="2" className="absolute right-[23vw] top-[62vh] hidden w-[11vw] md:block">
          <div data-piece data-rot="-7" data-reveal="manual">
            <Image
              src={heroReel.src}
              alt=""
              width={heroReel.width}
              height={heroReel.height}
              sizes="11vw"
              className="block h-auto w-full rounded-[10px] border-[3px] border-charcoal lift"
            />
          </div>
        </div>
        {/* Square post (real) */}
        <div data-depth="0.8" className="absolute bottom-[10vh] right-[3vw] hidden w-[15vw] lg:block">
          <div data-piece data-rot="3" data-reveal="manual">
            <Image
              src={heroSquare.src}
              alt=""
              width={heroSquare.width}
              height={heroSquare.height}
              sizes="15vw"
              className="block h-auto w-full bg-bone p-[4%] pb-[14%] lift"
            />
          </div>
        </div>
        {/* Sticky note */}
        <div data-depth="1.6" className="absolute right-[5vw] top-[49vh] w-[31vw] md:right-[37vw] md:top-[12vh] md:w-[12vw]">
          <div data-piece data-rot="-6" data-reveal="manual" className="bg-mustard p-3 text-charcoal lift md:p-4">
            <p className="motto text-[clamp(0.7rem,1.05vw,1rem)] leading-[1.6] tracking-[0.2em]">
              Content <span className="text-brick">&gt;</span>
              <br />
              Strategy <span className="text-brick">&gt;</span>
              <br />
              Growth
            </p>
            <Burst className="mt-2 w-8 text-terracotta" strokeWidth={4} />
          </div>
        </div>
        {/* Megaphone */}
        <div data-depth="2.4" className="absolute -right-[2vw] bottom-[26vh] hidden w-[16vw] md:block lg:bottom-[36vh]">
          <div data-piece data-rot="-12" data-reveal="manual">
            <Megaphone className="w-full drop-shadow-[0_14px_18px_rgb(36_35_33/0.25)]" />
          </div>
        </div>
        {/* Stamp */}
        <div data-depth="0.6" className="absolute right-[23vw] top-[9vh] z-10 hidden w-[7.5vw] md:block">
          <div data-piece data-rot="0" data-reveal="manual">
            <div data-stamp>
              <Stamp className="w-full text-charcoal" />
            </div>
          </div>
        </div>
        {/* Sparkles */}
        <div data-depth="3" className="absolute left-[8vw] top-[30vh] hidden md:block">
          <div data-piece data-rot="0" data-reveal="manual">
            <Sparkle className="w-10 text-terracotta" strokeWidth={3} />
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="gutter relative z-10 mt-auto grid gap-8 pb-8 pt-12 md:grid-cols-12 md:items-end md:pb-10">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="hero-fade max-w-[34rem] text-[1.05rem] leading-relaxed text-charcoal/90 md:text-lg">
            A creative marketing and digital experience studio. We plan, design and build the{" "}
            <em className="editorial text-[1.2em] text-brick">content, campaigns, websites and software</em> that make people stop,
            look and stay.
          </p>
          <div className="hero-fade relative mt-7 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "0.6s" }}>
            <Button href="/contact" variant="ink">
              Start a project
            </Button>
            <Button href="/work" variant="outline">
              Explore our work
            </Button>
            <div className="pointer-events-none absolute left-[26.5rem] top-1/2 hidden -translate-y-1/2 items-center gap-2 whitespace-nowrap xl:flex" aria-hidden="true">
              <SwoopArrow data-hero-draw data-reveal="manual" className="w-20 -scale-x-100 text-terracotta" strokeWidth={2.6} />
              <span data-hero-fade data-reveal="manual" className="font-hand -rotate-6 text-2xl text-terracotta">
                start here
              </span>
            </div>
          </div>
        </div>
        <div className="hidden items-end justify-end gap-4 md:col-span-6 md:flex lg:col-span-7">
          <a
            href="#manifesto"
            data-hero-fade
            data-reveal="manual"
            data-no-transition
            className="group flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.2em]"
          >
            <DownArrow className="h-12 w-6 text-charcoal transition-transform duration-500 group-hover:translate-y-1" strokeWidth={2.4} />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
