"use client";
/**
 * MotionDirector — one client component that choreographs every server-rendered section.
 *
 * Sections stay Server Components and simply declare intent with data attributes:
 *   data-reveal="up|fade|paper|clip|split|words|draw"   entrance on scroll
 *   data-delay="0.2"                                    extra delay (s)
 *   data-parallax="0.15"                                scroll-linked drift (−1…1)
 *   data-scrub                                          words ink in as you scroll (manifesto text)
 *   data-spin="120"                                     rotate N degrees across the viewport
 * Interactive sections (hero, services, rails) animate themselves and use data-reveal="manual".
 *
 * This keeps JavaScript per page tiny and the motion language consistent site-wide.
 */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from "@/lib/gsap";

const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

export default function MotionDirector() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const splits: SplitText[] = [];
    let ctx: gsap.Context | undefined;

    const frame = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const pending = q('[data-reveal]:not([data-reveal="manual"])');
        if (reduced) {
          gsap.set(pending, { autoAlpha: 1 });
          return;
        }
        const delay = (el: Element) => parseFloat(el.getAttribute("data-delay") || "0");
        const of = (type: string) => pending.filter((el) => el.dataset.reveal === type);

        // Batched entrances — siblings entering together get a natural stagger.
        const batch = (els: HTMLElement[], from: gsap.TweenVars, to: gsap.TweenVars) => {
          if (!els.length) return;
          gsap.set(els, { ...from, autoAlpha: 0 });
          ScrollTrigger.batch(els, {
            start: "top 88%",
            once: true,
            onEnter: (b) =>
              gsap.to(b, {
                ...to,
                autoAlpha: 1,
                stagger: 0.09,
                delay: delay(b[0]),
                overwrite: true,
              }),
          });
        };

        batch(of("up"), { y: 56 }, { y: 0, duration: 1.1 });
        batch(of("fade"), {}, { duration: 1.2, ease: "power1.out" });
        // "paper": a cut-out landing on the canvas — slight drop, settle and rotation.
        of("paper").forEach((el, i) => (el.dataset.rot ??= String(i % 2 ? 3 : -3)));
        batch(
          of("paper"),
          { y: 90, scale: 0.94, rotation: (_i: number, el: HTMLElement) => Number(el.dataset.rot) * 2.5 },
          { y: 0, scale: 1, rotation: (_i: number, el: HTMLElement) => Number(el.dataset.rot) * 0.35, duration: 1.3 },
        );

        // Clip reveals for imagery: a sheet unmasked from the bottom, inner content settles.
        of("clip").forEach((el) => {
          const inner = el.querySelector("[data-clip-inner]");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true }, delay: delay(el) });
          tl.fromTo(el, { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "ink" });
          if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "paper" }, 0);
        });

        // Split-line headline reveals (masked).
        of("split").forEach((el) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
            onSplit: (self) => {
              gsap.set(el, { autoAlpha: 1 });
              return gsap.from(self.lines, {
                yPercent: 110,
                rotate: 2,
                duration: 1.15,
                stagger: 0.08,
                delay: delay(el),
                // Not `once`: autoSplit re-runs onSplit on resize/font load and needs the
                // previous trigger alive to restore progress. toggleActions still plays it once.
                scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
              });
            },
          });
          splits.push(split);
        });

        // Word-by-word (short headings)
        of("words").forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words" });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(split.words, {
            yPercent: 115,
            duration: 1,
            stagger: 0.045,
            delay: delay(el),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // Hand-drawn marks draw themselves.
        of("draw").forEach((el) => {
          const paths = q<SVGPathElement>("path, circle, line, polyline", el);
          gsap.set(el, { autoAlpha: 1 });
          gsap.fromTo(
            paths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 1.1,
              stagger: 0.18,
              ease: "power2.inOut",
              delay: delay(el),
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        // Scroll-linked parallax (transform only).
        q("[data-parallax]").forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || "0.15");
          gsap.fromTo(
            el,
            { y: () => -speed * window.innerHeight * 0.25 },
            {
              y: () => speed * window.innerHeight * 0.25,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
            },
          );
        });

        q("[data-spin]").forEach((el) => {
          gsap.to(el, {
            rotation: parseFloat(el.dataset.spin || "120"),
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });

        // Manifesto text: each word inks in as you read down the page.
        q("[data-scrub]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });
      });

      // Fonts change line breaks — re-measure once they're in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    return () => {
      cancelAnimationFrame(frame);
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, [pathname]);

  return null;
}
