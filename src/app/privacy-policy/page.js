import LegalPage from "@/components/shared/LegalPage";
import { siteConfig, isConfigured } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How Nikhil Singh's website collects, uses and protects personal information submitted through the project enquiry form.",
  path: "/privacy-policy",
});

const contact = isConfigured(siteConfig.email) ? `by email at ${siteConfig.email}` : "through the contact page";

// NOTE: This is a plain-language template. Have it reviewed for your jurisdiction
// (e.g. India's Digital Personal Data Protection Act, 2023, or GDPR if you serve EU clients).
const sections = [
  {
    id: "who",
    title: "Who I am",
    body: [
      `This website is the personal portfolio of ${siteConfig.name}, an independent full stack developer. In this policy, "I", "me" and "my" refer to ${siteConfig.name}. If you have any questions about your information, you can reach me ${contact}.`,
    ],
  },
  {
    id: "collect",
    title: "Information I collect",
    body: [
      "When you submit the project enquiry form, I collect the details you choose to provide: your name, email address, and optionally your phone number, company name, project type, project description, approximate budget, expected timeline and how you found me.",
      "I don't ask for sensitive personal information, and I'd ask you not to include it in your project description.",
      "Like most websites, the hosting provider may automatically record basic technical information such as IP address, browser type and the pages requested. This is used for security and to keep the site running.",
    ],
  },
  {
    id: "use",
    title: "How I use your information",
    body: [
      "I use the information you submit only to read and respond to your enquiry, to discuss and estimate your project, and — if we work together — to communicate about that project.",
      "I don't sell your information, use it for unrelated marketing, or add you to a mailing list without asking.",
    ],
  },
  {
    id: "services",
    title: "Third-party services",
    body: [
      "Enquiry form submissions are emailed to my inbox through Google's Gmail service. The website is hosted on Vercel, which processes requests to serve the site.",
      "Photographs on this site are loaded from Unsplash's image servers, which receive standard request information (such as your IP address) when images load. Fonts are served from this website itself.",
      "Share buttons on blog articles are plain links. Nothing is sent to LinkedIn, X or WhatsApp unless you click them.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: [
      "This website does not set advertising or tracking cookies, and no analytics tools are installed at the time of writing. If that changes, this policy will be updated first.",
    ],
  },
  {
    id: "retention",
    title: "How long I keep information",
    body: [
      "Enquiry emails are kept for as long as needed to respond and, where a project goes ahead, for the duration of our working relationship and any period required for accounting or legal purposes. You can ask me to delete your enquiry at any time.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      `You can ask to see the information I hold about you, ask me to correct it, or ask me to delete it. To make a request, contact me ${contact}. I'll respond as soon as reasonably possible.`,
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "The site is served over HTTPS, the enquiry form validates and limits what can be submitted, and form contents are sent as plain text email. No method of transmission over the internet is completely secure, but I take reasonable steps to protect your information.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: ["I may update this policy from time to time. The date at the top of this page shows when it was last changed."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy Policy"
      path="/privacy-policy"
      title="Privacy *Policy*"
      intro="A plain-language explanation of what information this website collects, why, and what you can ask me to do with it."
      updated="2026-11-30"
      sections={sections}
    />
  );
}
