"use client";
/**
 * Paper-sheet page transition.
 * Internal link clicks are intercepted: a terracotta sheet slides up over the canvas,
 * the route changes underneath, and the sheet lifts away. Links remain real <a href>s,
 * so crawling, prefetching, middle-click and "open in new tab" are untouched.
 */
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import { site } from "@/lib/site";

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const sheet = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const failsafe = useRef<number | undefined>(undefined);

  const uncover = () => {
    const el = sheet.current;
    window.clearTimeout(failsafe.current);
    if (!el) return;
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    gsap.timeline({
      onComplete: () => {
        gsap.set(el, { autoAlpha: 0 });
        covering.current = false;
        lenis?.start();
        ScrollTrigger.refresh();
      },
    })
      .to(el.querySelector("[data-sheet-mark]"), { yPercent: -40, autoAlpha: 0, duration: 0.4, ease: "power2.in" })
      .to(el, { yPercent: -100, duration: 0.85, ease: "ink" }, 0.05);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (prefersReducedMotion() || covering.current || !sheet.current) return;

      e.preventDefault();
      covering.current = true;
      lenis?.stop();
      const el = sheet.current;
      gsap.timeline()
        .set(el, { autoAlpha: 1, yPercent: 100 })
        .to(el, { yPercent: 0, duration: 0.65, ease: "ink" })
        .fromTo(el.querySelector("[data-sheet-mark]"), { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.3)
        .add(() => {
          router.push(url.pathname + url.search + url.hash);
          // If navigation stalls for any reason, never leave the visitor behind a sheet.
          failsafe.current = window.setTimeout(uncover, 2500);
        });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis, router]);

  useEffect(() => {
    if (covering.current) requestAnimationFrame(uncover);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      ref={sheet}
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-[80] grid place-items-center bg-terracotta text-ivory"
    >
      <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" />
      <div data-sheet-mark className="relative text-center">
        <p className="font-serif text-[clamp(2.5rem,7vw,6rem)] leading-none">Thecontentcanvas</p>
        <p className="eyebrow mt-4 text-ivory/80">{site.motto}</p>
      </div>
    </div>
  );
}
