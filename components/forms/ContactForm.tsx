"use client";
/**
 * Project enquiry form.
 * Validates client-side with the shared Zod schema (instant feedback), then the API route
 * validates again server-side. Errors are announced, linked to fields and focus moves to the first one.
 */
import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { contactSchema, serviceOptions, budgetOptions } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "business" | "service" | "budget" | "details", string>>;
type Status = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full border-0 border-b-2 border-charcoal/25 bg-transparent px-0 pb-3 pt-7 text-lg text-charcoal outline-none transition-colors placeholder:text-transparent focus:border-charcoal focus-visible:outline-none aria-[invalid=true]:border-brick";
const floating =
  "pointer-events-none absolute left-0 top-7 origin-left text-lg text-muted transition-all duration-300 peer-focus:top-0 peer-focus:scale-[0.72] peer-focus:font-bold peer-focus:tracking-[0.14em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.72] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em]";

export default function ContactForm() {
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors;
      const next: Errors = {};
      (Object.keys(fe) as (keyof Errors)[]).forEach((k) => (next[k] = fe[k]?.[0]));
      setErrors(next);
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string[]> };
      if (!res.ok) {
        if (json.fields) {
          const next: Errors = {};
          Object.entries(json.fields).forEach(([k, v]) => (next[k as keyof Errors] = v?.[0]));
          setErrors(next);
        }
        setMessage(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setMessage("You seem to be offline. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm font-semibold text-brick">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-mustard p-10 lift md:p-14"
          >
            <span className="tape absolute -top-3 left-10 h-6 w-24 -rotate-3" aria-hidden="true" />
            <span className="grid size-14 place-items-center rounded-full bg-charcoal text-ivory">
              <Check className="size-7" aria-hidden="true" />
            </span>
            <h2 className="display mt-6 text-[clamp(2.6rem,5vw,4.4rem)]">Message received.</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Thank you — we&apos;ll read it properly and get back to you soon. In the meantime, say hi on Instagram at{" "}
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                {site.instagram.handle}
              </a>
              .
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-bold uppercase tracking-[0.16em] underline underline-offset-4">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0, y: -20 }}
            className="grid gap-10"
            aria-describedby="form-note"
          >
            <div className="grid gap-10 sm:grid-cols-2">
              <div className="relative">
                <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" className={field} {...a11y("name")} required />
                <label htmlFor="name" className={floating}>
                  Your name *
                </label>
                {err("name")}
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="Email" className={field} {...a11y("email")} required />
                <label htmlFor="email" className={floating}>
                  Email *
                </label>
                {err("email")}
              </div>
            </div>
            <div className="relative">
              <input id="business" name="business" type="text" autoComplete="organization" placeholder="Business name" className={field} {...a11y("business")} />
              <label htmlFor="business" className={floating}>
                Business name
              </label>
              {err("business")}
            </div>

            <fieldset aria-describedby={errors.service ? "service-error" : undefined}>
              <legend className="eyebrow text-muted">What are you interested in? *</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceOptions.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="service" value={s} className="peer sr-only" />
                    <span className="inline-flex min-h-11 items-center rounded-full border border-charcoal/25 px-4 text-sm font-semibold transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brick hover:border-charcoal">
                      {s}
                    </span>
                  </label>
                ))}
              </div>
              {err("service")}
            </fieldset>

            <fieldset>
              <legend className="eyebrow text-muted">Budget range (optional)</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {budgetOptions.map((b) => (
                  <label key={b} className="cursor-pointer">
                    <input type="radio" name="budget" value={b} className="peer sr-only" />
                    <span className="inline-flex min-h-11 items-center rounded-full border border-charcoal/25 px-4 text-sm font-semibold transition-colors peer-checked:border-terracotta peer-checked:bg-terracotta peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brick hover:border-charcoal">
                      {b}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="relative">
              <textarea id="details" name="details" rows={5} placeholder="Project details" className={cn(field, "resize-y")} {...a11y("details")} required />
              <label htmlFor="details" className={floating}>
                Tell us about the project *
              </label>
              {err("details")}
            </div>

            {/* Honeypot (hidden from people and assistive tech) */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company_site">Leave this field empty</label>
              <input id="company_site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div role="alert" aria-live="assertive">
              {status === "error" && <p className="rounded-sm border-l-4 border-brick bg-brick/10 p-4 font-semibold text-brick">{message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative isolate inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-charcoal px-8 text-sm font-bold uppercase tracking-[0.16em] text-ivory disabled:opacity-70"
              >
                <span aria-hidden="true" className="absolute inset-0 -z-10 translate-y-[101%] bg-terracotta transition-transform duration-500 ease-[var(--ease-paper)] group-hover:translate-y-0" />
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send it over <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  </>
                )}
              </button>
              <p id="form-note" className="text-sm text-muted">
                Fields marked * are required. We only use your details to reply to you.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
