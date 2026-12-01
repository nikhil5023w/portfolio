import { siteConfig, absoluteUrl, configuredSocials, isConfigured } from "@/config/site";
import { imageUrl } from "@/data/images";

/**
 * Build page metadata with canonical, Open Graph and Twitter tags.
 * `title` is the page-specific part — the root layout template appends the name.
 */
export function createMetadata({
  title,
  description,
  path = "/",
  image, // image registry key, or absolute URL
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
}) {
  const url = absoluteUrl(path);
  // Page photo when given, otherwise the generated default card (app/opengraph-image.js).
  const ogImage = {
    url: image
      ? image.startsWith("http")
        ? image
        : imageUrl(image, { w: 1200, h: 630, q: 70 })
      : absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: imageAlt || title,
  };
  const fullTitle = absoluteTitle ? title : `${title} — ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(ogImage && { images: [ogImage] }),
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(type === "article" && { authors: [siteConfig.name] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImage && { images: [ogImage.url] }),
      ...(isConfigured(siteConfig.twitterHandle) && { creator: siteConfig.twitterHandle }),
    },
  };
}

/* ─────────────────────────────  JSON-LD builders  ───────────────────────────── */

const personId = () => `${siteConfig.url}/#person`;
const websiteId = () => `${siteConfig.url}/#website`;

export function personSchema() {
  const sameAs = configuredSocials().map((s) => s.href);
  return {
    "@type": "Person",
    "@id": personId(),
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.shortIntro,
    url: siteConfig.url,
    ...(isConfigured(siteConfig.email) && { email: `mailto:${siteConfig.email}` }),
    ...(isConfigured(siteConfig.profileImage) && { image: absoluteUrl(siteConfig.profileImage) }),
    ...(sameAs.length && { sameAs }),
    knowsAbout: [
      "Web development",
      "Full stack development",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "E-commerce development",
      "Search engine optimisation",
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.tagline,
    inLanguage: siteConfig.language,
    publisher: { "@id": personId() },
  };
}

/** A freelance practice run by one person — no address, ratings or reviews are claimed. */
export function professionalServiceSchema(services) {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#service`,
    name: `${siteConfig.name} — Web Development`,
    url: absoluteUrl("/services"),
    description: siteConfig.tagline,
    founder: { "@id": personId() },
    ...(isConfigured(siteConfig.email) && { email: siteConfig.email }),
    ...(siteConfig.location && { areaServed: siteConfig.location }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web development services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
  };
}

export function serviceSchema(service) {
  return {
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.seo.description,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": personId() },
  };
}

export function articleSchema(post) {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: imageUrl(post.image, { w: 1200, h: 630 }),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { "@type": "Person", "@id": personId(), name: post.author, url: absoluteUrl("/about") },
    publisher: { "@id": personId() },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    keywords: post.tags?.join(", "),
    articleSection: post.category,
    inLanguage: siteConfig.language,
  };
}

export function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Wrap one or more schema nodes in a single @graph document. */
export function graph(...nodes) {
  return { "@context": "https://schema.org", "@graph": nodes.flat().filter(Boolean) };
}
