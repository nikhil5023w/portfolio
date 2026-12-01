import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Availability from "@/components/shared/Availability";
import Photo from "@/components/shared/Photo";
import EnquiryForm from "@/components/contact/EnquiryForm";
import { Eyebrow } from "@/components/shared/Typography";
import { siteConfig, configuredSocials, isConfigured } from "@/config/site";
import { createMetadata } from "@/lib/seo";
import PageArt from "@/components/art/PageArt";
import SplitWords from "@/components/motion/SplitWords";

export const metadata = createMetadata({
  title: "Contact — Start a Project",
  description:
    "Tell me about your website, e-commerce store, booking system or web application. Send a project enquiry to Nikhil Singh, freelance full stack developer.",
  path: "/contact",
  image: "windowWorkspace",
});

const NEXT_STEPS = [
  ["I read your enquiry", "Properly — and I'll ask follow-up questions if anything is unclear."],
  ["We have a short call", "To talk through goals, priorities and constraints. No obligation."],
  ["You get a written estimate", "Scope, milestones, timeline and cost, in plain language."],
];

export default function ContactPage() {
  const emailReady = isConfigured(siteConfig.email);
  const socials = configuredSocials();

  return (
    <section className="relative bg-paper pb-20 pt-24 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-gradient-to-b from-lavender to-paper" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem]">
        <PageArt variant="plane" />
      </div>
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} className="mb-8" />

        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Intro + form */}
          <div className="lg:col-span-7">
            <Availability className="animate-fade" />
            <h1 className="display-lg mt-6">
              <span className="block pb-[0.08em]">
                <SplitWords lines={[[{ t: "Let's build " }, { t: "something", accent: true, underline: true }, { t: " good." }]]} />
              </span>
            </h1>
            <p className="lead mt-5 max-w-xl animate-page-in [animation-delay:250ms]">
              Share a few details about your project. The more context you give, the more useful my reply will be — but
              rough ideas are welcome too.
            </p>

            <div id="enquiry" className="relative mt-10 scroll-mt-28 overflow-hidden rounded-[18px] bg-surface p-6 shadow-glow sm:p-9 animate-page-in [animation-delay:350ms]">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
              <h2 className="sr-only">Project enquiry form</h2>
              <EnquiryForm email={emailReady ? siteConfig.email : ""} />
            </div>
          </div>

          {/* Details sidebar */}
          <aside className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9" aria-label="Contact details">
            <div className="space-y-8 lg:sticky lg:top-24">
              <div className="relative hidden h-64 lg:block">
                <Photo name="windowWorkspace" ratio="fill" sizes="30vw" className="!absolute right-0 top-0 h-[85%] w-[75%]" />
                <div className="absolute bottom-0 left-0 w-[45%] border-[6px] border-paper">
                  <Photo name="writingNotes" ratio="square" sizes="14vw" />
                </div>
              </div>

              <div id="contact-details" className="scroll-mt-28">
                <Eyebrow>Direct contact</Eyebrow>
                <ul className="mt-5 space-y-4">
                  {emailReady && (
                    <li className="flex items-start gap-3">
                      <Mail aria-hidden="true" className="mt-1 size-4 text-accent" />
                      <a href={`mailto:${siteConfig.email}`} className="link-underline text-lg">
                        {siteConfig.email}
                      </a>
                    </li>
                  )}
                  {isConfigured(siteConfig.phone) && (
                    <li className="flex items-start gap-3">
                      <Phone aria-hidden="true" className="mt-1 size-4 text-accent" />
                      <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="link-underline text-lg">
                        {siteConfig.phone}
                      </a>
                    </li>
                  )}
                  {siteConfig.location && (
                    <li className="flex items-start gap-3">
                      <MapPin aria-hidden="true" className="mt-1 size-4 text-accent" />
                      <span className="text-lg">{siteConfig.location}</span>
                    </li>
                  )}
                  <li className="flex items-start gap-3">
                    <Clock aria-hidden="true" className="mt-1 size-4 text-accent" />
                    <span className="text-ink-soft">{siteConfig.responseTime}</span>
                  </li>
                </ul>
                {socials.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {socials.map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer me"
                          className="inline-flex rounded-full border border-line-strong px-3.5 py-1.5 text-sm hover:border-ink"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="relative overflow-hidden rounded-[14px] bg-brand p-6 text-white shadow-glow">
                <p className="eyebrow !text-white/60">What happens next</p>
                <ol className="mt-5 space-y-5">
                  {NEXT_STEPS.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[2rem_1fr]">
                      <span className="pt-1 font-mono text-xs text-white/70">0{i + 1}</span>
                      <div>
                        <p className="font-medium">{t}</p>
                        <p className="mt-1 text-[0.93rem] leading-relaxed text-white/85">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
