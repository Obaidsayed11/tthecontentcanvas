import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { publishedProjects } from "@/content/work";
import { articles } from "@/content/insights";

/**
 * Only indexable, meaningful pages. Placeholder case studies are excluded (they're noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly", lastModified: Date = now) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    entry("", 1, "weekly"),
    entry("/services", 0.9, "monthly"),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9, "monthly")),
    entry("/work", 0.8, "weekly"),
    ...publishedProjects.map((p) => entry(`/work/${p.slug}`, 0.7, "monthly")),
    entry("/about", 0.7, "monthly"),
    entry("/contact", 0.7, "yearly"),
    entry("/insights", 0.6, "weekly"),
    ...articles.map((a) => entry(`/insights/${a.slug}`, 0.6, "yearly", new Date(a.published))),
  ];
}
