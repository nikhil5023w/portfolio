import Image from "next/image";
import Photo from "@/components/shared/Photo";
import Button from "@/components/shared/Button";
import Reveal, { ImageReveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { siteConfig, isConfigured } from "@/config/site";
import { DrawPath } from "@/components/motion/DrawPath";

const FACTS = [
  { k: "Frontend", v: "React, Next.js, Tailwind CSS — fast, accessible interfaces." },
  { k: "Backend", v: "Node.js, Express, REST APIs, authentication and MongoDB." },
  { k: "Integrations", v: "Stripe, Sanity CMS, Cloudinary, Google Calendar API." },
];

/** Editorial about-preview: large statement, portrait/workspace, fact columns. */
export default function AboutPreview() {
  const hasPortrait = isConfigured(siteConfig.profileImage);
  return (
    <section className="section-y bg-paper" aria-labelledby="about-heading">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-4">
            <svg aria-hidden="true" viewBox="0 0 400 500" className="pointer-events-none absolute -inset-4 z-10 h-[calc(100%+2rem)] w-[calc(100%+2rem)] overflow-visible" preserveAspectRatio="none" fill="none">
              <defs>
                <linearGradient id="about-ring" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#4563ff" />
                  <stop offset="0.5" stopColor="#8757ff" />
                  <stop offset="1" stopColor="#ff776b" />
                </linearGradient>
              </defs>
              <DrawPath d="M200 6 C 330 4, 396 80, 394 240 C 392 420, 330 494, 200 494 C 60 494, 6 420, 6 250 C 6 90, 80 8, 220 12" stroke="url(#about-ring)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" duration={2.4} />
            </svg>
            <ImageReveal>
              {hasPortrait ? (
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image
                    src={siteConfig.profileImage}
                    alt={`Portrait of ${siteConfig.name}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <Photo name="brightDesk" ratio="portrait" sizes="(min-width: 1024px) 30vw, 100vw" />
              )}
            </ImageReveal>
            <div className="mt-4 flex items-center justify-between">
              <p className="eyebrow">{siteConfig.name}</p>
              <p className="eyebrow">{siteConfig.role}</p>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-8">
            <Eyebrow index="07">About</Eyebrow>
            <Reveal>
              <h2 id="about-heading" className="mt-5 text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em]">
                I&apos;m Nikhil — a full stack developer who cares how things{" "}
                <span className="accent-serif text-accent">feel</span>, not just how they work. I build websites,
                frontend experiences, backend functionality, APIs and custom applications.
              </h2>
            </Reveal>
            <p className="mt-6 max-w-2xl leading-relaxed text-ink-soft">
              I work professionally as a full stack developer, and alongside that role I partner directly with
              businesses and founders who want a developer they can actually talk to.
            </p>

            <dl className="mt-8 grid gap-6 border-t border-ink pt-6 sm:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.k}>
                  <dt className="eyebrow !text-ink">{f.k}</dt>
                  <dd className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Button href="/about" variant="outline">
                More about me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
