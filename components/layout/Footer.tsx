import Link from "next/link";
import { Instagram, Mail, MessageCircle, ArrowUp } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/content/services";
import { RollText } from "@/components/ui/RollLink";

/**
 * Footer continues the closing CTA's terracotta sheet, then ends on the oversized wordmark —
 * the canvas signed at the bottom corner.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-brick text-ivory">
      <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" aria-hidden="true" />
      <div className="gutter relative grid gap-12 border-t border-ivory/20 pt-14 pb-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-3xl">The Content Canvas</p>
          <p className="mt-2 text-sm text-ivory/80">{site.tagline}.</p>
          <p className="eyebrow mt-6 text-ivory/85">{site.motto}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow text-ivory/80">Studio</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] font-semibold">
            {[...nav, { href: "/insights", label: "Insights" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group inline-flex">
                  <RollText>{item.label}</RollText>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow text-ivory/80">Services</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] font-semibold">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group inline-flex">
                  <RollText>{s.title}</RollText>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-ivory/80">Say hello</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem] font-semibold">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-mustard">
                <Instagram className="size-4" aria-hidden="true" /> {site.instagram.handle}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-mustard">
                <Mail className="size-4" aria-hidden="true" /> {site.email}
              </a>
              {site.emailIsPlaceholder && <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-widest text-ivory/80">placeholder</span>}
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-mustard">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {site.whatsappIsPlaceholder && <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-widest text-ivory/80">placeholder</span>}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative gutter">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-serif leading-[0.8] tracking-[-0.03em] text-ivory/95 text-[clamp(3rem,13.6vw,15rem)]"
          data-reveal="up"
        >
          Thecontentcanvas
        </p>
      </div>

      <div className="gutter relative flex flex-col gap-4 border-t border-ivory/20 py-6 text-xs font-semibold text-ivory/85 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} The Content Canvas. All rights reserved.</p>
        <p className="editorial text-base normal-case text-ivory/90">Every brand has a story. We give it a canvas.</p>
        <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-[0.18em] hover:text-mustard" data-no-transition>
          Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
