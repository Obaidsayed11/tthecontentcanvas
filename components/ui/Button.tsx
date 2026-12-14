import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/motion/Magnetic";

type Variant = "ink" | "outline" | "terracotta" | "ivory" | "mustard";
const styles: Record<Variant, string> = {
  ink: "bg-charcoal text-ivory",
  outline: "border border-current text-current",
  terracotta: "bg-terracotta text-ivory",
  ivory: "bg-ivory text-charcoal",
  mustard: "bg-mustard text-charcoal",
};
const fill: Record<Variant, string> = {
  ink: "bg-terracotta",
  outline: "bg-charcoal",
  terracotta: "bg-charcoal",
  ivory: "bg-mustard",
  mustard: "bg-ivory",
};

/**
 * Pill CTA with an ink-fill that rises from below on hover, plus a magnetic pull.
 * Renders a Next <Link> for internal routes and an <a> for external ones.
 */
export default function Button({
  href,
  children,
  variant = "ink",
  className,
  external,
  icon = true,
  magnetic = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: boolean;
  magnetic?: boolean;
}) {
  const classes = cn(
    "group relative isolate inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.8rem] font-bold uppercase tracking-[0.14em]",
    "transition-colors duration-500",
    variant === "outline" && "hover:text-ivory",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-[var(--ease-paper)] group-hover:translate-y-0",
          fill[variant],
        )}
      />
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 ease-[var(--ease-paper)] group-hover:rotate-45"
        />
      )}
    </>
  );
  const el = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
