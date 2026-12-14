/**
 * Hand-drawn marks. Pure SVG, server-rendered, decorative (aria-hidden).
 * Add data-reveal="draw" on the <svg> to have MotionDirector draw them in on scroll.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { strokeWidth?: number };
const base = (sw = 2.2) =>
  ({
    fill: "none",
    stroke: "currentColor",
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
  }) as const;

export function CurlyArrow({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 160 110" {...base(strokeWidth)} {...p}>
      <path d="M6 18c28-14 66-10 74 14 7 22-22 34-28 18-6-17 26-24 44-10 16 12 22 36 30 54" />
      <path d="M114 80l12 15 6-19" />
    </svg>
  );
}

export function SwoopArrow({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 200 80" {...base(strokeWidth)} {...p}>
      <path d="M4 62C50 10 120 4 186 30" />
      <path d="M168 16l20 14-22 10" />
    </svg>
  );
}

export function DownArrow({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 60 120" {...base(strokeWidth)} {...p}>
      <path d="M30 4c-8 30 10 52-2 108" />
      <path d="M14 94l14 20 16-18" />
    </svg>
  );
}

export function ScribbleCircle({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 300 120" preserveAspectRatio="none" {...base(strokeWidth)} {...p}>
      <path d="M190 10C110 0 20 20 10 60c-9 38 92 54 170 50 80-4 118-30 108-58C278 20 200 8 120 16" />
    </svg>
  );
}

export function Underline({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" {...base(strokeWidth)} {...p}>
      <path d="M4 16c60-10 130-12 200-6 30 3 60 4 92-2" />
      <path d="M40 22c50-6 120-8 180-3" opacity=".6" />
    </svg>
  );
}

export function Burst({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 100 100" {...base(strokeWidth)} {...p}>
      <path d="M50 6v18M50 76v18M6 50h18M76 50h18M19 19l13 13M68 68l13 13M81 19L68 32M32 68L19 81" />
    </svg>
  );
}

export function Sparkle({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 60 60" {...base(strokeWidth)} {...p}>
      <path d="M30 4c2 16 10 24 26 26-16 2-24 10-26 26-2-16-10-24-26-26 16-2 24-10 26-26z" />
    </svg>
  );
}

export function Squiggle({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 220 30" {...base(strokeWidth)} {...p}>
      <path d="M4 16c14-14 24 14 38 0s24 14 38 0 24 14 38 0 24 14 38 0 24 14 38 0 18 8 22 4" />
    </svg>
  );
}

export function Heart({ strokeWidth, ...p }: P) {
  return (
    <svg viewBox="0 0 60 56" {...base(strokeWidth)} {...p}>
      <path d="M30 50C10 36 4 26 6 16 8 6 22 2 30 14c8-12 22-8 24 2 2 10-4 20-24 34z" />
    </svg>
  );
}

/** Circular stamp with text on a path. Rotation is driven by scroll (see Hero), never perpetual. */
export function Stamp({
  text = "Every brand has a story • We give it a canvas • ",
  className,
  id = "stamp",
}: {
  text?: string;
  className?: string;
  id?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <circle cx="100" cy="100" r="98" fill="currentColor" />
      <text
        fill="var(--color-ivory)"
        style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 15.5, letterSpacing: "0.22em", textTransform: "uppercase" }}
      >
        <textPath href={`#${id}`} startOffset="0">
          {text}
        </textPath>
      </text>
      <g fill="none" stroke="var(--color-ivory)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M78 112c10-30 34-40 50-26-14 2-26 12-30 26" />
        <path d="M84 122l-8 10M74 118c6 2 12 2 14-4" />
      </g>
    </svg>
  );
}
