import type { Metadata } from "next";
import { Instagram, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { SpeechBubble } from "@/components/visuals/Illustrations";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Start a Project",
  description:
    "Tell The Content Canvas about your brand or project — social media, content, brand strategy, Meta Ads, websites or software. We'll get back to you soon.",
  path: "/contact",
});

const next = [
  { t: "We read it properly", d: "Someone from the studio reads your message and looks at your brand and channels." },
  { t: "A short call", d: "We talk through goals, timelines and what success looks like for you." },
  { t: "A clear proposal", d: "You get a scoped plan with deliverables and costs — no vague packages." },
];

export default function ContactPage() {
  const direct = [
    { href: site.instagram.url, label: "Instagram", value: site.instagram.handle, Icon: Instagram, external: true, placeholder: false },
    { href: `mailto:${site.email}`, label: "Email", value: site.email, Icon: Mail, external: false, placeholder: site.emailIsPlaceholder },
    { href: site.whatsapp, label: "WhatsApp", value: site.whatsappIsPlaceholder ? "Number to be added" : "Message us", Icon: MessageCircle, external: true, placeholder: site.whatsappIsPlaceholder },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        label="Start a project"
        title={
          <>
            Let&apos;s make something worth <span className="hl">scrolling</span> for.
          </>
        }
        aside={<SpeechBubble label="hello!" aria-hidden="true" className="ml-auto w-44 rotate-6 md:w-56" />}
      />

      <section aria-label="Contact form and details" className="gutter grid gap-16 pb-28 md:grid-cols-12 md:pb-40">
        <div className="md:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-14 md:col-span-4 md:col-start-9">
          <div>
            <h2 className="eyebrow text-brick">Prefer to talk directly?</h2>
            <ul className="mt-6 border-t border-charcoal/15">
              {direct.map(({ href, label, value, Icon, external, placeholder }) => (
                <li key={label} className="border-b border-charcoal/15">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-20 items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-4">
                      <Icon className="size-5 text-terracotta" aria-hidden="true" />
                      <span>
                        <span className="display block text-2xl leading-none">{label}</span>
                        <span className="mt-1 block break-all text-sm text-muted">
                          {value}
                          {placeholder && <span className="ml-2 text-[0.6rem] font-bold uppercase tracking-widest text-brick">placeholder</span>}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-brick">What happens next</h2>
            <ol className="mt-6 space-y-6">
              {next.map((n, i) => (
                <li key={n.t} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="editorial text-2xl text-terracotta">0{i + 1}</span>
                  <span>
                    <span className="block font-bold">{n.t}</span>
                    <span className="mt-1 block text-charcoal/80">{n.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </>
  );
}
