import { cn } from "@/lib/utils";

/** "(02) — Selected work" index label used to open sections, magazine-style. */
export default function SectionLabel({ index, children, className }: { index: string; children: string; className?: string }) {
  return (
    <p data-reveal="fade" className={cn("eyebrow flex items-center gap-3", className)}>
      <span className="editorial text-base normal-case tracking-normal">({index})</span>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  );
}
