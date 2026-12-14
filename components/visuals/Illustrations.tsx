/**
 * Vintage-inspired line illustrations — the marketing objects of the brand's world.
 * Drawn with a single ink weight and flat pigment fills, like cut-paper prints.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const ink = { stroke: "var(--color-charcoal)", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const a11y = { "aria-hidden": true, focusable: false } as const;

export function Megaphone(p: P) {
  return (
    <svg viewBox="0 0 220 160" {...a11y} {...p}>
      <path d="M40 62l96-44v124L40 98z" fill="var(--color-terracotta)" {...ink} />
      <rect x="18" y="58" width="26" height="44" rx="6" fill="var(--color-mustard)" {...ink} />
      <path d="M58 100l10 40h18l-6-36" fill="var(--color-parchment)" {...ink} />
      <ellipse cx="136" cy="80" rx="10" ry="62" fill="var(--color-bone)" {...ink} />
      <path d="M166 50l26-14M172 80h30M166 110l26 14" fill="none" {...ink} />
      <path d="M58 70l60-26M60 84l58-20" fill="none" stroke="var(--color-charcoal)" strokeWidth="1.2" opacity=".5" />
    </svg>
  );
}

export function Lightbulb(p: P) {
  return (
    <svg viewBox="0 0 140 190" {...a11y} {...p}>
      <path d="M70 12c-32 0-54 24-54 54 0 22 12 34 22 46 6 8 8 16 8 26h48c0-10 2-18 8-26 10-12 22-24 22-46 0-30-22-54-54-54z" fill="var(--color-mustard)" {...ink} />
      <rect x="46" y="140" width="48" height="14" rx="4" fill="var(--color-parchment)" {...ink} />
      <rect x="50" y="154" width="40" height="12" rx="4" fill="var(--color-parchment)" {...ink} />
      <path d="M60 172h20" fill="none" {...ink} />
      <path d="M56 138c0-26-10-40-10-56 0-10 8-16 14-10 6 6 0 18 10 18s4-12 10-18c6-6 14 0 14 10 0 16-10 30-10 56" fill="none" {...ink} strokeWidth={1.8} />
      <path d="M36 50c4-12 12-20 22-24" fill="none" stroke="var(--color-bone)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Eye(p: P) {
  return (
    <svg viewBox="0 0 200 120" {...a11y} {...p}>
      <path d="M8 60C40 16 160 16 192 60 160 104 40 104 8 60z" fill="var(--color-bone)" {...ink} />
      <circle cx="100" cy="60" r="30" fill="var(--color-terracotta)" {...ink} />
      <circle cx="100" cy="60" r="13" fill="var(--color-charcoal)" />
      <circle cx="108" cy="52" r="5" fill="var(--color-bone)" />
      <path d="M40 22l-8-14M70 12l-4-12M100 8V-2M130 12l4-12M160 22l8-14" fill="none" {...ink} />
    </svg>
  );
}

export function Phone(p: P) {
  return (
    <svg viewBox="0 0 120 210" {...a11y} {...p}>
      <rect x="6" y="6" width="108" height="198" rx="18" fill="var(--color-charcoal)" {...ink} />
      <rect x="14" y="22" width="92" height="166" rx="8" fill="var(--color-bone)" />
      <rect x="22" y="32" width="76" height="76" fill="var(--color-terracotta)" />
      <circle cx="30" cy="122" r="5" fill="none" {...ink} strokeWidth={1.8} />
      <path d="M44 120h40M24 140h68M24 152h52" {...ink} strokeWidth={1.8} />
      <path d="M48 12h24" stroke="var(--color-bone)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function PointingHand(p: P) {
  return (
    <svg viewBox="0 0 200 110" {...a11y} {...p}>
      <path
        d="M10 44h40c6-14 18-24 34-26l70-2c10 0 12 14 2 16l-46 2h58c12 0 12 16 0 16h-56 50c12 0 12 16 0 16H114h36c10 0 10 14 0 14H82c-18 0-30-6-36-14H10z"
        fill="var(--color-bone)"
        {...ink}
      />
      <path d="M10 40h32v58H10z" fill="var(--color-mustard)" {...ink} />
      <path d="M96 52h22M100 70h18" fill="none" {...ink} strokeWidth={1.6} />
    </svg>
  );
}

export function SpeechBubble({ label = "Hello!", ...p }: P & { label?: string }) {
  return (
    <svg viewBox="0 0 200 130" {...a11y} {...p}>
      <path d="M20 14h160c6 0 10 4 10 10v62c0 6-4 10-10 10H86l-34 26 6-26H20c-6 0-10-4-10-10V24c0-6 4-10 10-10z" fill="var(--color-bone)" {...ink} />
      <text x="100" y="66" textAnchor="middle" style={{ fontFamily: "var(--font-hand)", fontSize: 34, fill: "var(--color-charcoal)" }}>
        {label}
      </text>
    </svg>
  );
}
