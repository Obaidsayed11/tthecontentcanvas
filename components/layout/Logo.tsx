import Link from "next/link";
import { cn } from "@/lib/utils";

/** The wordmark, set in the editorial serif to echo the brand's logotype. */
export default function Logo({ className, withMotto = false }: { className?: string; withMotto?: boolean }) {
  return (
    <Link href="/" aria-label="The Content Canvas — home" className={cn("group inline-flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.55rem] font-medium tracking-[-0.01em] transition-transform duration-500 ease-[var(--ease-paper)] group-hover:-translate-y-px">
        Thecontentcanvas
      </span>
      {withMotto && (
        <span className="motto mt-1.5 text-[0.6rem] tracking-[0.32em] opacity-80">
          Content &gt; Strategy &gt; Growth
        </span>
      )}
    </Link>
  );
}
