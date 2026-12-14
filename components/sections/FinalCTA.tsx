import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle, PenLine } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import Poster from "@/components/visuals/Poster";
import { CurlyArrow, Sparkle } from "@/components/visuals/Doodles";
import { site } from "@/lib/site";

/**
 * The closing spread. A terracotta sheet that runs straight into the brick footer,
 * with one big magnetic invitation and four ways to reach the studio.
 */
export default function FinalCTA() {
  const links = [
    { href: "/contact", label: "Start a project", Icon: PenLine, external: false, note: undefined },
    { href: site.instagram.url, label: "Instagram", Icon: Instagram, external: true, note: site.instagram.handle },
    { href: `mailto:${site.email}`, label: "Email", Icon: Mail, external: false, note: site.email + (site.emailIsPlaceholder ? " (placeholder)" : "") },
    { href: site.whatsapp, label: "WhatsApp", Icon: MessageCircle, external: true, note: site.whatsappIsPlaceholder ? "number to be added" : "Message us" },
  ];
  return (
    <section aria-labelledby="cta-title" className="on-dark torn-top relative overflow-clip bg-terracotta pb-20 pt-28 text-ivory md:pb-28 md:pt-40">
      <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" aria-hidden="true" />

      <div aria-hidden="true" className="pointer-events-none">
        <div data-parallax="0.3" className="absolute bottom-[7%] left-[27vw] hidden w-[10vw] lg:block">
          <div data-reveal="paper" data-rot="8">
            <Poster variant="quote" tone="mustard" headline="Your *story* next?" className="aspect-[4/5] w-full lift" compact />
          </div>
        </div>
        <Sparkle data-reveal="draw" className="absolute left-[6vw] top-[18%] w-10 text-mustard" strokeWidth={3} />
      </div>

      <div className="gutter relative">
        <h2 id="cta-title" className="display text-[clamp(3.8rem,13vw,13rem)]">
          <span data-reveal="split" className="block">
            So, what are we
          </span>
          <span data-reveal="split" data-delay="0.12" className="block md:pl-[10vw]">
            creating <span className="editorial normal-case text-charcoal">next?</span>
          </span>
        </h2>

        <div className="mt-14 grid items-center gap-12 md:mt-20 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Magnetic strength={0.4}>
              <Link
                href="/contact"
                data-cursor="Let's go"
                data-cursor-tone="light"
                className="group relative grid size-56 place-items-center rounded-full bg-mustard p-8 text-center text-charcoal transition-transform duration-700 ease-[var(--ease-paper)] hover:scale-105 md:size-64"
              >
                <span className="display text-[1.9rem] leading-[0.95] md:text-[2.2rem]">
                  Let&apos;s build something great
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute bottom-9 size-6 transition-transform duration-500 group-hover:rotate-45"
                />
              </Link>
            </Magnetic>
            <CurlyArrow
              data-reveal="draw"
              aria-hidden="true"
              className="absolute -top-8 left-56 hidden w-28 rotate-[100deg] text-ivory/80 md:left-64 md:block"
            />
          </div>

          <ul className="grid gap-px overflow-hidden rounded-sm bg-ivory/20 sm:grid-cols-2 md:col-span-7">
            {links.map(({ href, label, Icon, external, note }) => (
              <li key={label} className="bg-brick">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-28 items-start justify-between gap-4 p-6 transition-colors duration-500 hover:bg-[#8f362e]"
                >
                  <span>
                    <Icon className="size-5 text-ivory" aria-hidden="true" />
                    <span className="display mt-4 block text-[2rem] leading-none">{label}</span>
                    {note && <span className="mt-2 block break-all text-sm text-ivory/90">{note}</span>}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
