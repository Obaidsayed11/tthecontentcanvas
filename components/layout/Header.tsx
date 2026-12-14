"use client";
/**
 * Header: transparent over the hero, then tucks away on scroll-down and returns as a solid
 * paper bar on scroll-up. Mobile gets a full-screen menu that unfurls from the toggle.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn, pad2 } from "@/lib/utils";
import Logo from "./Logo";
import { RollText } from "@/components/ui/RollLink";
import { useLenis } from "@/components/motion/SmoothScroll";

export default function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Scroll state (works with Lenis and native scroll alike)
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 240 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, focus management and Escape while the menu is open
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-paper)]",
        // No transform/backdrop while open: either would trap the fixed menu inside the header box.
        hidden && !open && "-translate-y-full",
        solid && !open ? "bg-ivory/90 shadow-[0_1px_0_rgb(36_35_33/0.08)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className={cn("gutter flex h-[var(--header-h)] items-center justify-between gap-6", open && "text-ivory")}>
        <Logo className="relative z-[2]" />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 text-[0.75rem] lg:gap-8 font-bold uppercase tracking-[0.16em]">
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative inline-flex items-center py-2"
                >
                  <RollText>{item.label}</RollText>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-terracotta transition-transform duration-300",
                      isActive(item.href) ? "scale-100" : "scale-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-[2] flex items-center gap-2 sm:gap-3">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${site.instagram.handle} (opens in a new tab)`}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-charcoal/10"
          >
            <Instagram className="size-[18px]" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="group hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-charcoal px-5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-terracotta sm:inline-flex"
          >
            <RollText>Start a project</RollText>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={cn("absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[var(--ease-paper)]", open && "translate-y-[5px] rotate-45")} />
              <span className={cn("absolute bottom-0 left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[var(--ease-paper)]", open && "-translate-y-[5px] -rotate-45")} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-dark fixed inset-0 z-[1] flex flex-col bg-charcoal text-ivory md:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.6rem) 2.2rem)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.6rem) 2.2rem)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.6rem) 2.2rem)" }}
            transition={{ duration: reduce ? 0.01 : 0.75, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-0 opacity-30 mix-blend-screen [background-image:var(--grain)]" aria-hidden="true" />
            <nav aria-label="Mobile" className="gutter relative mt-[calc(var(--header-h)+2rem)] flex-1">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="line-mask">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex items-baseline gap-4 py-1 display text-[clamp(3.2rem,15vw,5.5rem)]",
                          isActive(item.href) ? "text-mustard" : "text-ivory",
                        )}
                      >
                        <span className="font-sans text-xs font-bold tracking-[0.2em] text-ivory/50">{pad2(i + 1)}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="gutter relative grid gap-5 border-t border-ivory/15 py-8"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <p className="editorial text-2xl text-ivory/90">{site.concept}</p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/30 px-4">
                  <Instagram className="size-4" aria-hidden="true" /> {site.instagram.handle}
                </a>
                <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mustard px-4 text-charcoal">
                  Start a project <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
