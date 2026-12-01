/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the single place to edit personal details.
 * ─────────────────────────────────────────────────────────────
 *  Anything marked TODO is a placeholder. Values that still contain
 *  "your-" or "example.com" are treated as NOT configured and are
 *  hidden from the UI and from structured data automatically.
 */

export const siteConfig = {
  name: "Nikhil Singh",
  wordmark: "NIKHIL SINGH",
  role: "Full Stack Developer",
  positioning: "Full Stack Developer · Web Developer · Freelance Developer",
  tagline:
    "I build modern websites and powerful web applications that help businesses turn ideas into digital experiences.",
  shortIntro:
    "Independent full stack developer designing and building websites, e-commerce stores and custom web applications for businesses, startups and individuals.",

  // Primary domain. Override with NEXT_PUBLIC_SITE_URL (e.g. when a custom domain is added).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nikhil5023w.vercel.app").replace(/\/$/, ""),
  locale: "en_IN",
  language: "en",

  // Availability indicator shown in the hero and contact page.
  availability: {
    open: true,
    label: "Available for new projects",
  },

  // ── Contact details (TODO: replace) ──────────────────────────
  email: "nikhil5023w@gmail.com",
  phone: "", // TODO: e.g. "+91 00000 00000" — leave empty to hide
  location: "", // TODO: e.g. "City, Country" — leave empty to hide
  responseTime: "I usually reply within one to two working days.", // edit if needed

  // ── Profile assets (TODO: replace) ───────────────────────────
  // Put your photo at /public/images/profile.jpg and set the path below.
  profileImage: "", // TODO: e.g. "/images/profile.jpg"
  resumeUrl: "", // TODO: e.g. "/nikhil-singh-resume.pdf" — leave empty to hide

  // ── Social profiles (TODO: replace) ──────────────────────────
  social: [
    { label: "GitHub", href: "https://github.com/your-username" }, // TODO
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-profile" }, // TODO
    { label: "X / Twitter", href: "" }, // optional
    { label: "Dribbble", href: "" }, // optional
  ],
  twitterHandle: "", // TODO optional, e.g. "@yourhandle"
};

/** True when a config value is filled in with something real. */
export function isConfigured(value) {
  if (!value || typeof value !== "string") return false;
  return !/your-|example\.com/i.test(value);
}

export function configuredSocials() {
  return siteConfig.social.filter((s) => isConfigured(s.href));
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? "" : "/"}${path}`;
}
