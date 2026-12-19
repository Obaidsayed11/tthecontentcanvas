import { site } from "@/lib/site";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

/**
 * Contact form endpoint.
 * - Server-side validation with the same schema the form uses
 * - Honeypot + simple per-IP rate limit (in-memory; use a shared store such as Upstash on multi-instance hosting)
 * - Same-origin check to block cross-site form posts
 * - Delivery through Resend's HTTP API; credentials live only in server env vars
 */
export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { company_site, ...data } = parsed.data;
  // Honeypot tripped: pretend success so bots learn nothing.
  if (company_site) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  // Enquiries go to the studio inbox (site.email) unless CONTACT_TO_EMAIL overrides it.
  const to = process.env.CONTACT_TO_EMAIL?.trim() || site.email;
  // Resend's shared sender works without a verified domain, but only delivers to the email the
  // Resend account was created with. Verify a domain and set CONTACT_FROM_EMAIL to send from it.
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "The Content Canvas <onboarding@resend.dev>";
  if (!key) {
    console.error("[contact] Email delivery is not configured (RESEND_API_KEY missing).");
    return NextResponse.json(
      { error: `Our contact form isn't connected yet. Please email us at ${site.email} or message us on Instagram.` },
      { status: 503 },
    );
  }

  const rows: [string, string | undefined][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Business", data.business],
    ["Service", data.service],
    ["Budget", data.budget],
    ["Project details", data.details],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || "—"}`).join("\n");
  const html = `<h2>New project enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td valign="top"><strong>${k}</strong></td><td>${escapeHtml(v || "—").replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New enquiry: ${data.service} — ${data.name}`.slice(0, 180),
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ error: "We couldn't send your message. Please try again or email us directly." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Network error", err);
    return NextResponse.json({ error: "We couldn't send your message. Please try again or email us directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
