import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Text that rolls up to a second copy on hover/focus — used for nav and inline CTAs. */
export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <span className="transition-transform duration-500 ease-[var(--ease-paper)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full transition-transform duration-500 ease-[var(--ease-paper)] group-hover:-translate-y-full group-focus-visible:-translate-y-full editorial normal-case"
      >
        {children}
      </span>
    </span>
  );
}

export default function RollLink({ children, className, ...props }: ComponentProps<typeof Link> & { children: string }) {
  return (
    <Link {...props} className={cn("group inline-flex", className)}>
      <RollText>{children}</RollText>
    </Link>
  );
}
