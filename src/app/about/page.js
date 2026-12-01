import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import Photo from "@/components/shared/Photo";
import Button from "@/components/shared/Button";
import CtaBand from "@/components/shared/CtaBand";
import Parallax from "@/components/shared/Parallax";
import Reveal, { Stagger, StaggerItem } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { capabilities, journey, principles, skills } from "@/data/content";
import { siteConfig, isConfigured } from "@/config/site";
import { createMetadata } from "@/lib/seo";
import SkillOrbit from "@/components/art/SkillOrbit";
import RevealWords from "@/components/motion/RevealWords";
import { DrawPath } from "@/components/motion/DrawPath";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "About — Full Stack Developer",
  description:
    "Meet Nikhil Singh, a full stack developer building websites, APIs and custom web applications with React, Next.js, Node.js and MongoDB for businesses and startups.",
  path: "/about",
  image: "brightDesk",
});

export default function AboutPage() {
  const hasPortrait = isConfigured(siteConfig.profileImage);
  const hasResume = isConfigured(siteConfig.resumeUrl);

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About"
        title="Developer by trade, *problem-solver* by habit."
        intro="I'm Nikhil Singh, a full stack developer. I build websites and web applications that are clear to use, quick to load and sensible to maintain — and I work directly with the people who rely on them."
        images={["windowWorkspace", "writingNotes"]}
        art="orbit"
        tone="bg-lavender"
        meta={[
          ["Role", siteConfig.role],
          ["Works with", "Businesses & startups"],
          ["Core stack", "React · Next · Node"],
          ["Availability", siteConfig.availability.open ? "Taking projects" : "Limited"],
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Start a Project</Button>
          {hasResume && (
            <Button href={siteConfig.resumeUrl} variant="outline" external arrow={false}>
              Download résumé
            </Button>
          )}
        </div>
      </PageHero>

      {/* Introduction — editorial spread */}
      <section className="section-y bg-surface" aria-labelledby="intro-heading">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-5">
            {hasPortrait ? (
              <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                <Image
                  src={siteConfig.profileImage}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <Parallax distance={30} className="aspect-[4/5] overflow-hidden rounded-[14px]">
                <Photo name="brightDesk" ratio="fill" sizes="(min-width: 1024px) 38vw, 100vw" />
              </Parallax>
            )}
            <div className="absolute -bottom-6 right-4 rounded-[12px] bg-brand px-5 py-4 text-white shadow-glow sm:right-[-1.5rem]">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/70">Currently</p>
              <p className="mt-1 font-medium">Full stack developer + freelance</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <Eyebrow index="01">Introduction</Eyebrow>
            <h2 id="intro-heading" className="mt-5 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.03em]">
              I currently work as a full stack developer, and I&apos;m building an independent practice for clients who
              want a <span className="accent-serif text-accent">dependable developer</span> without the overhead of an
              agency.
            </h2>
            <div className="mt-8 grid gap-6 text-[1rem] leading-[1.75] text-ink-soft sm:grid-cols-2">
              <p>
                My work spans the whole stack: responsive front ends in React and Next.js, back ends in Node.js and
                Express, REST APIs, authentication, and data modelled in MongoDB.
              </p>
              <p>
                I also connect the services real businesses depend on — Sanity for content, Cloudinary for media, Stripe
                for payments and the Google Calendar API for scheduling.
              </p>
              <p className="sm:col-span-2 border-l-2 border-accent pl-5 text-ink">
                What I enjoy most is the translation work: taking a messy set of requirements, finding the simplest version
                that genuinely solves the problem, and turning it into software people find obvious to use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy — asymmetric list with large numerals */}
      <section className="section-y bg-paper" aria-labelledby="philosophy-heading">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Eyebrow index="02">Development philosophy</Eyebrow>
              <RevealWords id="philosophy-heading" text="Principles I *build* by" className="display-md mt-4" />
              <Photo name="tabletSketch" ratio="landscape" className="mt-8 hidden lg:block" sizes="30vw" />
            </div>
          </div>
          <ol className="lg:col-span-8">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                className={cn(
                  "group grid grid-cols-[4rem_1fr] gap-4 border-t border-line py-7 sm:grid-cols-[6rem_1fr]",
                  i % 2 === 1 && "lg:ml-16"
                )}
              >
                <span
                  className="text-[3.2rem] font-medium leading-none tracking-[-0.05em] text-transparent transition-colors duration-500 group-hover:text-current sm:text-[4.5rem]"
                  style={{ WebkitTextStroke: `1.5px ${["#4563ff", "#8757ff", "#ff776b", "#4563ff"][i]}`, color: ["#4563ff", "#8757ff", "#ff776b", "#4563ff"][i] }}
                >
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-[1.4rem] font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What I do — horizontal strip on a tinted band */}
      <section className="section-y-sm bg-mist" aria-labelledby="what-heading">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="what-heading" className="display-sm">
              What I do <span className="accent-serif">day to day</span>
            </h2>
            <Button href="/services" variant="outline" size="sm">
              Services
            </Button>
          </div>
          <Stagger as="ul" className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <StaggerItem as="li" key={c.title} className="flex gap-4 border-t border-line-strong pt-5">
                <span className="font-mono text-[0.7rem] text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-medium tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-soft">{c.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Technical capabilities — bento */}
      <section className="section-y overflow-hidden bg-mist" aria-labelledby="skills-heading">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="03">Technical capabilities</Eyebrow>
              <RevealWords id="skills-heading" text="The *toolkit*" className="display-lg mt-4" />
            </div>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-soft lg:col-span-5">
              A focused, modern JavaScript stack — well supported, fast in production and easy for other developers to
              pick up later.
            </p>
          </div>
          <div className="mt-12 overflow-x-clip px-6 sm:px-0">
            <SkillOrbit groups={skills} />
          </div>
        </div>
      </section>

      {/* Journey — horizontal timeline */}
      <section className="section-y bg-surface" aria-labelledby="journey-heading">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <Eyebrow index="04">Professional journey</Eyebrow>
              <h2 id="journey-heading" className="display-lg mt-4">
                How I <span className="accent-serif">got here</span>
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <Photo name="studyDesk" ratio="wide" sizes="25vw" />
              <Photo name="developerDesk" ratio="wide" sizes="25vw" className="mt-6" />
            </div>
          </div>
          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <svg aria-hidden="true" viewBox="0 0 1000 24" preserveAspectRatio="none" className="absolute left-0 right-0 top-[-6px] hidden h-6 w-full lg:block" fill="none">
              <defs>
                <linearGradient id="journey-grad" x1="0" x2="1">
                  <stop offset="0" stopColor="#4563ff" />
                  <stop offset="0.5" stopColor="#8757ff" />
                  <stop offset="1" stopColor="#ff776b" />
                </linearGradient>
              </defs>
              <DrawPath d="M0 12 C 120 0, 130 24, 250 12 S 380 0, 500 12 S 630 24, 750 12 S 880 0, 1000 12" stroke="url(#journey-grad)" strokeWidth="2" vectorEffect="non-scaling-stroke" duration={2} />
            </svg>
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.08} className="relative">
                <span
                  className="relative z-10 block size-[13px] rounded-full ring-4 ring-surface"
                  style={{ background: ["#4563ff", "#8757ff", "#ff776b", "#4563ff"][i % 4] }}
                />
                <p className="eyebrow mt-5">Chapter {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[1.25rem] font-medium tracking-[-0.025em]">{j.title}</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">{j.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Working approach — split with overlapping photos */}
      <section className="section-y bg-paper" aria-labelledby="approach-heading">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="relative h-[24rem] sm:h-[28rem] lg:col-span-5">
            <Photo name="deskPlanning" ratio="fill" sizes="30vw" className="!absolute left-0 top-0 h-[78%] w-[70%]" />
            <div className="absolute bottom-0 right-0 w-[52%] border-[6px] border-paper">
              <Photo name="documentsReview" ratio="portrait" sizes="22vw" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="05">Working approach</Eyebrow>
            <h2 id="approach-heading" className="display-md mt-4">
              How working <span className="accent-serif">together</span> looks
            </h2>
            <dl className="mt-8">
              {[
                ["Written scope", "Every project starts with a written summary of what's included, so expectations are clear on both sides."],
                ["Visible progress", "A private preview link that updates as I build, plus short, regular progress notes."],
                ["Realistic availability", "As I also work full time, I agree working hours and response times up front — and stick to them."],
                ["You own everything", "Code, content, accounts and domains are yours. Handover includes documentation."],
              ].map(([t, d]) => (
                <div key={t} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-medium">{t}</dt>
                  <dd className="text-[0.95rem] leading-relaxed text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
            <Button href="/process" variant="outline" className="mt-6">
              See my process
            </Button>
          </div>
        </div>
      </section>

      <CtaBand title="Got a project in mind? *Let's talk it through.*" />
    </>
  );
}
