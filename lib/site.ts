/**
 * Single source of truth for business details.
 * Anything marked PLACEHOLDER must be replaced (via .env) before launch.
 * Contact is by email only (no WhatsApp/phone).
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
  /** Studio inbox: shown on the site and where contact-form enquiries are delivered. */
  email: pick(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "sayedalvara@gmail.com"),
  /** Kept for the UI/JSON-LD checks; the real address is set above. */
  emailIsPlaceholder: false,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
