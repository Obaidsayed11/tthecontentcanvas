import { cn } from "@/lib/utils";

/**
 * CSS-only marquee (transform animation, pauses on hover, stops for reduced motion).
 * The duplicate track is aria-hidden so screen readers read the items once.
 */
export default function Marquee({
  items,
  className,
  separator = "›",
  speed = 38,
  reverse = false,
}: {
  items: string[];
  className?: string;
  separator?: string;
  speed?: number;
  reverse?: boolean;
}) {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span className="px-[0.45em]">{item}</span>
          <span aria-hidden="true" className="px-[0.2em] opacity-60">
            {separator}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("marquee flex overflow-hidden whitespace-nowrap", className)}>
      <div
        className="marquee-track flex shrink-0"
        style={{ ["--marquee-speed" as string]: `${speed}s`, animationDirection: reverse ? "reverse" : undefined }}
      >
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
