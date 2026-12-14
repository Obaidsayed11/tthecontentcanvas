import Image from "next/image";
import type { Project } from "@/content/work";
import { cn } from "@/lib/utils";
import Poster from "./Poster";
import { getIgPost } from "@/content/instagram";
import { Stamp, Sparkle } from "./Doodles";

const frameBg: Record<Project["poster"]["tone"], string> = {
  terracotta: "bg-parchment",
  mustard: "bg-sage",
  charcoal: "bg-terracotta",
  sage: "bg-charcoal",
  parchment: "bg-sage",
  brick: "bg-parchment",
};

/**
 * Art-directed project frame: the project's pieces laid out on a coloured sheet like prints
 * on a desk. Pieces fan out on hover/focus of the parent `group`.
 * When a real `cover` image is supplied it takes over (next/image, responsive, lazy).
 * When `prints` (real Instagram posts) are supplied, they are laid out as prints on the sheet,
 * never cropped: each print is sized to fit both the frame's height and width budget (container units).
 */

/** Slots per print count: [left %, top %, height budget cqh, width budget cqw, rotation deg]. First print = hero, drawn last. */
const SLOTS: Record<number, [number, number, number, number, number][]> = {
  1: [[50, 50, 80, 82, -1.5]],
  2: [[36, 42, 64, 50, -3], [64, 74, 40, 62, 3]],
  3: [[50, 50, 70, 44, -1], [21, 46, 50, 34, -6], [79, 54, 50, 34, 5]],
  4: [[50, 49, 70, 46, -1.5], [19, 36, 42, 32, -7], [81, 38, 42, 32, 6], [77, 78, 32, 30, -4]],
};

function Prints({ keys, sizes, priority }: { keys: string[]; sizes: string; priority?: boolean }) {
  const posts = keys.slice(0, 4).map(getIgPost);
  const slots = SLOTS[posts.length];
  return (
    <div className="absolute inset-0 [container-type:size]">
      {posts
        .map((post, i) => ({ post, slot: slots[i], i }))
        .reverse()
        .map(({ post, slot: [x, y, hb, wb, r], i }) => {
          const ratio = post.width / post.height;
          return (
            <div
              key={post.key}
              className="absolute transition-[rotate,translate] duration-700 ease-[var(--ease-paper)] [rotate:var(--r)] [translate:-50%_-50%] group-hover:[rotate:calc(var(--r)*1.7)] group-hover:[translate:calc(-50%+var(--dx))_calc(-50%-1.5%)]"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                height: `min(${hb}cqh, ${(wb / ratio).toFixed(2)}cqw)`,
                aspectRatio: `${post.width} / ${post.height}`,
                ["--r" as string]: `${r}deg`,
                ["--dx" as string]: i === 0 ? "0%" : x < 50 ? "-6%" : "6%",
              }}
            >
              <Image
                src={post.src}
                alt={i === 0 ? post.alt : ""}
                width={post.width}
                height={post.height}
                sizes={sizes}
                priority={priority && i === 0}
                className="block size-full bg-bone object-cover lift"
              />
            </div>
          );
        })}
    </div>
  );
}
export default function WorkFrame({
  project,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const { poster } = project;
  const piece = "absolute transition-transform duration-700 ease-[var(--ease-paper)]";

  if (project.prints?.length) {
    return (
      <div className={cn("relative overflow-hidden", frameBg[poster.tone], className)}>
        <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" aria-hidden="true" />
        <Prints keys={project.prints} sizes={sizes} priority={priority} />
      </div>
    );
  }

  if (project.cover) {
    return (
      <div className={cn("relative overflow-hidden bg-parchment", className)}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-1000 ease-[var(--ease-paper)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", frameBg[poster.tone], className)} aria-hidden="true">
      <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" />
      <div data-clip-inner className="absolute inset-0">
        {poster.variant === "quote" && (
          <>
            <div className={cn(piece, "left-[10%] top-[16%] w-[34%] -rotate-[9deg] group-hover:-translate-x-[12%] group-hover:-rotate-[14deg]")}>
              <Poster variant="quote" tone="charcoal" headline="Your brand needs a *voice*." sub="read the caption ↓" className="aspect-[4/5] w-full lift" compact />
            </div>
            <div className={cn(piece, "right-[9%] top-[18%] w-[34%] rotate-[8deg] group-hover:translate-x-[12%] group-hover:rotate-[13deg]")}>
              <Poster variant="quote" tone="mustard" headline="Consistency beats *virality*." className="aspect-[4/5] w-full lift" compact />
            </div>
            <div className={cn(piece, "left-1/2 top-[9%] w-[40%] -translate-x-1/2 rotate-[1deg] group-hover:-translate-y-[3%] group-hover:rotate-0")}>
              <Poster {...poster} className="aspect-[4/5] w-full lift" />
            </div>
          </>
        )}

        {poster.variant === "carousel" && (
          <>
            <div className={cn(piece, "left-[14%] top-[14%] w-[36%] -rotate-[7deg] bg-ivory p-[3%] lift group-hover:-translate-x-[10%]")}>
              <div className="aspect-[4/5] w-full bg-parchment" />
            </div>
            <div className={cn(piece, "right-[12%] top-[18%] w-[36%] rotate-[7deg] bg-ivory p-[3%] lift group-hover:translate-x-[10%]")}>
              <div className="aspect-[4/5] w-full bg-terracotta/80" />
            </div>
            <div className={cn(piece, "left-1/2 top-[8%] w-[52%] -translate-x-1/2 group-hover:-translate-y-[2%]")}>
              <Poster {...poster} className="aspect-[4/5] w-full lift" />
            </div>
          </>
        )}

        {poster.variant === "browser" && (
          <>
            <div className={cn(piece, "left-[8%] top-[12%] w-[84%] group-hover:-translate-y-[2%]")}>
              <Poster {...poster} className="aspect-[16/11] w-full rounded-[10px] lift" />
            </div>
            <div className={cn(piece, "bottom-[6%] right-[6%] w-[18%] rotate-[8deg] group-hover:rotate-[20deg]")}>
              <Stamp className="w-full text-charcoal" id={`stamp-${project.slug}`} />
            </div>
          </>
        )}

        {!["quote", "carousel", "browser"].includes(poster.variant) && (
          <div
            className={cn(
              piece,
              "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-3deg] group-hover:rotate-[2deg]",
              poster.variant === "reel" ? "w-[34%]" : "w-[50%]",
            )}
          >
            <Poster
              {...poster}
              className={cn("w-full lift", poster.variant === "reel" ? "aspect-[9/16] rounded-[10px]" : poster.variant === "app" ? "aspect-[4/3]" : "aspect-square")}
            />
          </div>
        )}

        <Sparkle className="absolute left-[6%] bottom-[8%] w-[6%] text-charcoal/60 transition-transform duration-700 group-hover:rotate-90" strokeWidth={3} />
      </div>
    </div>
  );
}
