/**
 * Poster — code-built creative compositions in the brand's visual language.
 * Used as hero collage pieces, social showcase posts and portfolio covers until real
 * project visuals are supplied. Typography scales with the container (cqw units),
 * so a poster looks identical at thumbnail and full-bleed sizes.
 *
 * Headline syntax: wrap a word in *asterisks* to put a highlighter behind it.
 */
import { Play, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import type { PosterVariant, Tone } from "@/content/work";
import { cn } from "@/lib/utils";
import { CurlyArrow, Sparkle, Underline, Squiggle } from "./Doodles";
import { Megaphone, Eye, Lightbulb } from "./Illustrations";

const tones: Record<Tone, { bg: string; fg: string; hl: string; soft: string }> = {
  terracotta: { bg: "bg-terracotta", fg: "text-ivory", hl: "hl", soft: "bg-ivory/15" },
  mustard: { bg: "bg-mustard", fg: "text-charcoal", hl: "hl-terra", soft: "bg-charcoal/10" },
  charcoal: { bg: "bg-charcoal", fg: "text-ivory", hl: "hl", soft: "bg-ivory/10" },
  sage: { bg: "bg-sage", fg: "text-charcoal", hl: "hl", soft: "bg-charcoal/10" },
  parchment: { bg: "bg-parchment", fg: "text-charcoal", hl: "hl", soft: "bg-charcoal/10" },
  brick: { bg: "bg-brick", fg: "text-ivory", hl: "hl", soft: "bg-ivory/15" },
};

function Headline({ text, className, hl }: { text: string; className?: string; hl: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.startsWith("*") ? (
          <span key={i} className={cn("hl", hl, "text-charcoal")}>
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}

/** Stylised cutout portrait (no real person depicted). */
function Cutout({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true" focusable="false">
      <circle cx="60" cy="62" r="56" fill="var(--color-mustard)" />
      <path d="M18 140c4-30 20-44 42-44s38 14 42 44z" fill="var(--color-charcoal)" />
      <circle cx="60" cy="58" r="24" fill="var(--color-parchment)" stroke="var(--color-charcoal)" strokeWidth="2.4" />
      <path d="M36 52c0-18 12-28 26-28 16 0 24 10 24 24-8-6-22-6-30-14-4 8-12 14-20 18z" fill="var(--color-charcoal)" />
      <path d="M52 66c4 4 12 4 16 0" fill="none" stroke="var(--color-charcoal)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type PosterProps = {
  variant: PosterVariant;
  tone: Tone;
  headline: string;
  sub?: string;
  className?: string;
  /** Hide the decorative chrome for very small renders. */
  compact?: boolean;
};

export default function Poster({ variant, tone, headline, sub, className, compact }: PosterProps) {
  const t = tones[tone];
  const root = cn("relative isolate overflow-hidden @container select-none", t.bg, t.fg, className);

  switch (variant) {
    case "quote":
      return (
        <div className={root} aria-hidden="true">
          <p className="absolute left-[7cqw] top-[7cqw] eyebrow text-[2.6cqw] opacity-80">thecontentcanvas</p>
          <Headline text={headline} hl={t.hl} className="absolute left-[7cqw] right-[30cqw] top-[16cqw] block display text-[13.5cqw] leading-[0.9]" />
          <Cutout className="absolute -bottom-[2cqw] right-[4cqw] w-[44cqw]" />
          {!compact && (
            <>
              <CurlyArrow className="absolute bottom-[26cqw] left-[30cqw] w-[24cqw] rotate-[8deg] text-mustard" strokeWidth={3} />
              <p className="absolute bottom-[8cqw] left-[7cqw] font-hand text-[6.4cqw] leading-none">{sub}</p>
            </>
          )}
        </div>
      );

    case "carousel":
      return (
        <div className={root} aria-hidden="true">
          <div className="absolute inset-[6cqw] flex gap-[3cqw]">
            <div className="relative flex w-[82%] shrink-0 flex-col justify-between bg-ivory p-[6cqw] text-charcoal lift">
              <span className="eyebrow text-[2.4cqw] text-brick">{sub ?? "1/8"}</span>
              <Headline text={headline} hl={t.hl} className="block display text-[11.5cqw] leading-[0.92]" />
              <div className="flex items-end justify-between">
                <Lightbulb className="w-[18cqw] -rotate-6" />
                <span className="font-hand text-[5.4cqw]">swipe →</span>
              </div>
              <Underline className="absolute left-[6cqw] top-[48%] w-[50%] text-terracotta" strokeWidth={3} />
            </div>
            <div className="w-[60%] shrink-0 bg-parchment p-[5cqw] text-charcoal opacity-95">
              <span className="eyebrow text-[2.4cqw] text-brick">2/8</span>
              <p className="mt-[4cqw] editorial text-[7cqw] leading-tight">Content, ads, search, email…</p>
            </div>
          </div>
          <div className="absolute bottom-[2.5cqw] left-1/2 flex -translate-x-1/2 gap-[1.2cqw]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={cn("size-[1.6cqw] rounded-full", i === 0 ? "bg-charcoal" : "bg-charcoal/30")} />
            ))}
          </div>
        </div>
      );

    case "reel":
      return (
        <div className={root} aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_30%_20%,var(--color-terracotta)_0%,transparent_60%)] opacity-70" />
          <div className="absolute inset-x-[6cqw] top-[5cqw] h-[1cqw] overflow-hidden rounded-full bg-ivory/25">
            <div className="reel-progress h-full bg-ivory" />
          </div>
          <Headline text={headline} hl={t.hl} className="absolute left-[8cqw] right-[8cqw] top-[22%] block display text-[17cqw] leading-[0.9]" />
          <span className="absolute left-1/2 top-[62%] grid size-[22cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[0.6cqw] border-ivory/80">
            <Play className="ml-[1cqw] size-[9cqw] fill-ivory" strokeWidth={0} />
          </span>
          {!compact && (
            <div className="absolute bottom-[22cqw] right-[5cqw] flex flex-col items-center gap-[6cqw]">
              <Heart className="size-[8cqw]" strokeWidth={1.8} />
              <MessageCircle className="size-[8cqw]" strokeWidth={1.8} />
              <Send className="size-[8cqw]" strokeWidth={1.8} />
            </div>
          )}
          <div className="absolute bottom-[7cqw] left-[7cqw] right-[22cqw]">
            <p className="text-[4.2cqw] font-bold">thecontentcanvas</p>
            <p className="mt-[1cqw] text-[3.6cqw] opacity-80">{sub ?? "Reel"} · original audio</p>
          </div>
        </div>
      );

    case "campaign":
      return (
        <div className={root} aria-hidden="true">
          <Megaphone className="absolute -right-[6cqw] top-[10cqw] w-[78cqw] -rotate-[10deg]" />
          <Headline text={headline} hl={t.hl} className="absolute bottom-[10cqw] left-[7cqw] right-[7cqw] block display text-[19cqw] leading-[0.86]" />
          <Sparkle className="absolute left-[8cqw] top-[10cqw] w-[10cqw] text-terracotta" strokeWidth={3} />
          <p className="absolute left-[8cqw] top-[24cqw] eyebrow text-[2.6cqw]">{sub}</p>
        </div>
      );

    case "ad":
      return (
        <div className={root} aria-hidden="true">
          <div className="absolute inset-[6cqw] flex flex-col bg-bone text-charcoal lift">
            <div className="flex items-center gap-[2.4cqw] p-[3.4cqw]">
              <span className="size-[7cqw] rounded-full bg-terracotta" />
              <span className="leading-tight">
                <span className="block text-[3.4cqw] font-bold">Your brand</span>
                <span className="block text-[2.8cqw] opacity-60">{sub ?? "Sponsored"}</span>
              </span>
              <MoreHorizontal className="ml-auto size-[5cqw]" />
            </div>
            <div className="relative flex-1 overflow-hidden bg-mustard">
              <Eye className="absolute left-1/2 top-[44%] w-[62%] -translate-x-1/2 -translate-y-1/2" />
              <Headline text={headline} hl="hl-terra" className="absolute bottom-[4cqw] left-[4cqw] right-[4cqw] block display text-[11cqw] leading-[0.9]" />
            </div>
            <div className="flex items-center justify-between bg-parchment px-[3.4cqw] py-[2.6cqw]">
              <span className="text-[3cqw] font-semibold">Discover the collection</span>
              <span className="rounded-[1cqw] bg-charcoal px-[2.6cqw] py-[1.2cqw] text-[2.8cqw] font-bold text-ivory">Learn more</span>
            </div>
            <div className="flex gap-[3cqw] px-[3.4cqw] py-[2.4cqw]">
              <Heart className="size-[5cqw]" />
              <MessageCircle className="size-[5cqw]" />
              <Send className="size-[5cqw]" />
              <Bookmark className="ml-auto size-[5cqw]" />
            </div>
          </div>
        </div>
      );

    case "browser":
      return (
        <div className={root} aria-hidden="true">
          <div className="absolute inset-x-[5cqw] top-[8cqw] bottom-0 flex flex-col overflow-hidden rounded-t-[2cqw] bg-ivory text-charcoal">
            <div className="flex items-center gap-[1.4cqw] border-b border-charcoal/10 px-[3cqw] py-[2.2cqw]">
              {["bg-terracotta", "bg-mustard", "bg-sage-deep"].map((c) => (
                <span key={c} className={cn("size-[2cqw] rounded-full", c)} />
              ))}
              <span className="mx-auto rounded-full bg-parchment px-[6cqw] py-[0.8cqw] text-[2.4cqw] opacity-70">{sub ?? "yourbrand.com"}</span>
            </div>
            <div className="relative flex-1 p-[5cqw]">
              <div className="flex items-center justify-between">
                <span className="font-serif text-[4.4cqw]">Thecontentcanvas</span>
                <span className="flex gap-[2cqw]">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-[0.8cqw] w-[6cqw] rounded-full bg-charcoal/30" />
                  ))}
                </span>
              </div>
              <Headline text={headline} hl={t.hl} className="mt-[7cqw] block display text-[13cqw] leading-[0.88]" />
              <div className="mt-[4cqw] flex gap-[2cqw]">
                <span className="rounded-full bg-charcoal px-[3.4cqw] py-[1.4cqw] text-[2.6cqw] font-bold text-ivory">Start a project</span>
                <span className="rounded-full border border-charcoal px-[3.4cqw] py-[1.4cqw] text-[2.6cqw] font-bold">Our work</span>
              </div>
              {!compact && (
                <>
                  <div className="absolute bottom-[4cqw] right-[5cqw] h-[30cqw] w-[24cqw] rotate-[5deg] bg-terracotta lift" />
                  <div className="absolute bottom-[10cqw] right-[22cqw] h-[22cqw] w-[18cqw] -rotate-[6deg] bg-mustard lift" />
                  <Squiggle className="absolute bottom-[6cqw] left-[5cqw] w-[30cqw] text-terracotta" strokeWidth={3} />
                </>
              )}
            </div>
          </div>
        </div>
      );

    case "app":
      return (
        <div className={root} aria-hidden="true">
          <div className="absolute inset-[6cqw] flex overflow-hidden rounded-[2cqw] bg-bone text-charcoal lift">
            <div className="flex w-[22%] flex-col gap-[3cqw] bg-charcoal p-[3cqw]">
              <span className="size-[5cqw] rounded-[1.2cqw] bg-mustard" />
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cn("h-[1.2cqw] rounded-full", i === 1 ? "bg-ivory" : "bg-ivory/30")} />
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-[3cqw] p-[4cqw]">
              <Headline text={headline} hl={t.hl} className="block display text-[9cqw] leading-[0.9]" />
              <div className="grid grid-cols-3 gap-[2cqw]">
                {["bg-terracotta", "bg-sage", "bg-mustard"].map((c) => (
                  <div key={c} className={cn("h-[12cqw] rounded-[1.4cqw]", c)} />
                ))}
              </div>
              <div className="flex flex-1 items-end gap-[1.6cqw] rounded-[1.4cqw] bg-parchment p-[3cqw]">
                {[38, 62, 48, 80, 56, 92, 70].map((h, i) => (
                  <span key={i} className={cn("flex-1 rounded-t-[0.8cqw]", i === 5 ? "bg-terracotta" : "bg-charcoal/70")} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="flex items-center justify-between rounded-[1.4cqw] border border-charcoal/15 px-[3cqw] py-[2cqw]">
                <span className="text-[2.8cqw] font-semibold">Auto-send invoices</span>
                <span className="flex h-[4cqw] w-[7.5cqw] items-center justify-end rounded-full bg-terracotta p-[0.6cqw]">
                  <span className="size-[2.8cqw] rounded-full bg-ivory" />
                </span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
