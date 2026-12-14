"use client";
/**
 * Desktop-only cursor: an ink dot that grows into a labelled "paint blob" over interactive work.
 *   data-cursor="View"   → shows a label
 *   data-cursor-tone="light" → ivory blob for dark surfaces
 * Not rendered on touch devices or for reduced-motion users; native cursor stays the fallback.
 */
import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current) return;
    const el = dot.current;
    document.documentElement.classList.add("has-cursor");
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const interactive = target.closest("a, button, [role='button'], label, summary, input, select, textarea");
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(Boolean(interactive) && !labelled);
      el.dataset.tone = labelled?.dataset.cursorTone ?? "";
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[90] grid place-items-center rounded-full transition-[width,height,background-color] duration-300 ease-[var(--ease-paper)]",
        "bg-charcoal text-ivory data-[tone=light]:bg-mustard data-[tone=light]:text-charcoal",
        label ? "size-24" : hovering ? "size-10 bg-terracotta/90 mix-blend-multiply" : "size-3",
      )}
    >
      <span
        className={cn(
          "eyebrow text-[0.65rem] transition-opacity duration-200",
          label ? "opacity-100 delay-100" : "opacity-0",
        )}
      >
        {label}
      </span>
    </div>
  );
}
