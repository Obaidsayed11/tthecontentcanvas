import { site } from "./site";
import type { Service } from "@/content/services";
import type { Article } from "@/content/insights";

/**
 * JSON-LD builders. Only verified facts are included:
 * no address, phone, opening hours, ratings, reviews or awards until they are supplied.
 */
const url = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function organizationSchema() {
  const contactPoint = site.emailIsPlaceholder
    ? undefined
    : [{ "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: site.country, availableLanguage: ["en", "hi"] }];
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: "Thecontentcanvas",
    slogan: site.motto,
    description: site.description,
    url: url(),
    logo: url("/images/thecontentcanvas-logo.jpg"),
    image: url("/opengraph-image"),
    sameAs: [site.instagram.url],
    // Country only — the exact address and service areas are not yet confirmed.
    address: { "@type": "PostalAddress", addressCountry: site.country },
    knowsAbout: [
      "Social media marketing",
      "Instagram marketing",
      "Content creation",
      "Brand strategy",
      "Meta Ads",
      "Web development",
      "Custom software development",
    ],
    ...(contactPoint ? { contactPoint } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: url(),
    name: site.name,
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: url(item.path),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url(`/services/${service.slug}`)}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: url(`/services/${service.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.includes.map((inc) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: inc.title, description: inc.text },
      })),
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    url: url(`/insights/${article.slug}`),
    mainEntityOfPage: url(`/insights/${article.slug}`),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function creativeWorkSchema(p: {
  slug: string;
  title: string;
  summary: string;
  category: string;
  images?: string[];
  sameAs?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    genre: p.category,
    url: url(`/work/${p.slug}`),
    creator: { "@id": ORG_ID },
    ...(p.images?.length ? { image: p.images.map((i) => url(i)) } : {}),
    ...(p.sameAs ? { sameAs: p.sameAs } : {}),
  };
}
