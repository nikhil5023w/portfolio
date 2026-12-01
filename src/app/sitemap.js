import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { posts } from "@/data/blog";

// Bump when static page content changes meaningfully.
const CONTENT_UPDATED = "2026-11-30";

export default function sitemap() {
  const url = (path) => `${siteConfig.url}${path}`;
  const page = (path, priority, changeFrequency = "monthly", lastModified = CONTENT_UPDATED) => ({
    url: url(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1.0, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/projects", 0.8),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.6)),
    page("/about", 0.7),
    page("/process", 0.6),
    page("/contact", 0.8),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, "monthly", p.updatedAt || p.publishedAt)),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}
