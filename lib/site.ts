/**
 * Single source of truth for business details.
 * Anything marked PLACEHOLDER must be replaced (via .env) before launch.
 * Nothing here is invented: address, phone, hours and ratings are deliberately absent.
 */
// NEXT_PUBLIC_* must be read with static property access so Next can inline them in client bundles.
const pick = (value: string | undefined, fallback: string) => value?.trim() || fallback;

export const site = {
  name: "The Content Canvas",
  shortName: "Content Canvas",
  tagline: "Creative Marketing & Digital Solutions",
  motto: "Content > Strategy > Growth",
  concept: "Every brand has a story. We give it a canvas.",
  description:
    "The Content Canvas is a creative marketing and digital experience studio. We run social media, create content, shape brand strategy, manage Meta Ads, and design and build websites and software.",
  url: pick(process.env.NEXT_PUBLIC_SITE_URL, "https://www.example.com").replace(/\/$/, ""), // PLACEHOLDER domain
  locale: "en_IN",
  country: "IN",
  instagram: {
    handle: "@_thecontentcanvas_",
    url: "https://www.instagram.com/_thecontentcanvas_/",
  },
  email: pick(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "hello@example.com"), // PLACEHOLDER
  whatsapp: pick(process.env.NEXT_PUBLIC_WHATSAPP_URL, "https://wa.me/910000000000"), // PLACEHOLDER
  /** True while a detail is still a placeholder — used to label it in the UI and keep it out of JSON-LD. */
  emailIsPlaceholder: !process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
  whatsappIsPlaceholder: !process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim(),
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
