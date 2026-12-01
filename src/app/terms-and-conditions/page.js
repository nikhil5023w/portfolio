import LegalPage from "@/components/shared/LegalPage";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms for using Nikhil Singh's portfolio website, its content and concept projects, and how project engagements are agreed.",
  path: "/terms-and-conditions",
});

// NOTE: Template terms for the website itself. Client projects should be covered
// by a separate written agreement. Have these reviewed for your jurisdiction.
const sections = [
  {
    id: "about",
    title: "About these terms",
    body: [
      `These terms apply to your use of this website, operated by ${siteConfig.name}. By using the site you agree to them. If you don't agree, please don't use the site.`,
    ],
  },
  {
    id: "content",
    title: "Website content",
    body: [
      "The articles and information on this site are provided for general guidance. They're written carefully, but they aren't professional advice for your specific situation, and technology changes quickly. Please don't rely on them as a substitute for advice tailored to your project.",
    ],
  },
  {
    id: "concepts",
    title: "Concept projects",
    body: [
      'Projects labelled "Concept Project" or "Self-Initiated Project" are design and development explorations created to demonstrate my approach. They are not client work, and the names, interfaces and scenarios are illustrative. Any resemblance to real businesses is unintentional.',
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: [
      `Unless stated otherwise, the text, layouts, code and concept designs on this site belong to ${siteConfig.name}. You're welcome to share links to pages. Please don't copy substantial parts of the site without permission.`,
      "Photography is used under the Unsplash licence and remains the property of the respective photographers.",
    ],
  },
  {
    id: "enquiries",
    title: "Enquiries and estimates",
    body: [
      "Submitting an enquiry doesn't create any obligation for either of us. Estimates are based on the information available at the time and are valid for the period stated in them.",
      "If we decide to work together, the scope, deliverables, timeline, payment terms and ownership of work will be set out in a separate written agreement, which will take precedence over these website terms.",
    ],
  },
  {
    id: "links",
    title: "External links",
    body: [
      "Links to third-party websites are provided for convenience. I'm not responsible for the content or practices of those sites.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      "This website is provided \"as is\". To the extent permitted by law, I'm not liable for any loss arising from use of the site or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    body: ["I may update these terms occasionally. The date at the top of this page shows the latest version."],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms & Conditions"
      path="/terms-and-conditions"
      title="Terms & *Conditions*"
      intro="The ground rules for using this website, its articles and its concept projects."
      updated="2026-11-30"
      sections={sections}
    />
  );
}
