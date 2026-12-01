/**
 * Project enquiry validation — shared by the client form and the API route,
 * so the rules can never drift apart.
 */

export const PROJECT_TYPES = [
  "Business Website",
  "E-commerce Website",
  "Web Application",
  "Booking System",
  "Website Redesign",
  "Maintenance & Support",
  "Other",
];

export const BUDGETS = [
  "Under ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Not Sure Yet",
];

export const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "3+ months", "Flexible"];

export const REFERRAL_SOURCES = [
  "Google search",
  "LinkedIn",
  "GitHub",
  "Referral from someone",
  "Social media",
  "Other",
];

export const LIMITS = { name: 100, email: 160, phone: 30, company: 120, description: 4000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,30}$/;

export function normaliseEnquiry(input = {}) {
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  return {
    name: str(input.name),
    email: str(input.email).toLowerCase(),
    phone: str(input.phone),
    company: str(input.company),
    projectType: str(input.projectType),
    description: str(input.description),
    budget: str(input.budget),
    timeline: str(input.timeline),
    source: str(input.source),
  };
}

/** Returns an object of field → message. An empty object means valid. */
export function validateEnquiry(data) {
  const e = {};
  if (data.name.length < 2) e.name = "Please enter your full name.";
  else if (data.name.length > LIMITS.name) e.name = "That name is a little too long.";

  if (!data.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > LIMITS.email)
    e.email = "Please enter a valid email address.";

  if (data.phone && !PHONE_RE.test(data.phone)) e.phone = "Please enter a valid phone number, or leave it blank.";
  if (data.company.length > LIMITS.company) e.company = "Please shorten the company name.";
  if (!PROJECT_TYPES.includes(data.projectType)) e.projectType = "Please choose a project type.";

  if (data.description.length < 30)
    e.description = "Please describe your project in a little more detail (at least 30 characters).";
  else if (data.description.length > LIMITS.description)
    e.description = `Please keep the description under ${LIMITS.description} characters.`;

  if (!BUDGETS.includes(data.budget)) e.budget = "Please choose an approximate budget.";
  if (!TIMELINES.includes(data.timeline)) e.timeline = "Please choose an expected timeline.";
  if (data.source && !REFERRAL_SOURCES.includes(data.source)) e.source = "Please choose an option from the list.";
  return e;
}

/** Plain-text summary used for email bodies and the mailto fallback. */
export function enquiryToText(d) {
  const lines = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    d.phone ? `Phone: ${d.phone}` : null,
    d.company ? `Company: ${d.company}` : null,
    `Project type: ${d.projectType}`,
    `Budget: ${d.budget}`,
    `Timeline: ${d.timeline}`,
    d.source ? `Found me via: ${d.source}` : null,
    "",
    "Project description:",
    d.description,
  ];
  return lines.filter((l) => l !== null).join("\n");
}
