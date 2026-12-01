import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Photo from "@/components/shared/Photo";
import Parallax from "@/components/shared/Parallax";
import CtaBand from "@/components/shared/CtaBand";
import JsonLd from "@/components/shared/JsonLd";
import Icon from "@/components/shared/Icon";
import Reveal from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { services } from "@/data/services";
import { createMetadata, graph, professionalServiceSchema } from "@/lib/seo";
import { serviceTheme } from "@/data/theme";
import ServiceIllustration from "@/components/art/ServiceIllustration";
import RevealWords from "@/components/motion/RevealWords";
import Tilt from "@/components/motion/Tilt";

export const metadata = createMetadata({
  title: "Web Development Services",
  description:
    "Website development, e-commerce, full stack web applications, booking systems, redesigns and maintenance — services from freelance developer Nikhil Singh.",
  path: "/services",
  image: "webDesignScreens",
});

export default function ServicesPage() {
  const [featured, ...rest] = services;
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        title="Six ways I can *help* your business online."
        intro="Your first website, an online store, a booking system or a tool your team uses every day — each service is delivered by me, end to end, with clear scope and honest timelines."
        images={["webDesignScreens", "calendarCoffee"]}
        art="waves"
        tone="bg-mist"
        meta={services.slice(0, 4).map((s) => [s.number, s.shortTitle])}
      />

      {/* Featured service */}
      <section className="bg-surface section-y" aria-labelledby={`${featured.slug}-title`}>
        <div className="container-x">
          <Tilt max={3} className="rounded-[18px]">
          <article id={featured.slug} className="grid scroll-mt-24 overflow-hidden rounded-[18px] shadow-glow lg:grid-cols-12">
            <Parallax distance={40} className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]">
              <Photo name={featured.hero.image} ratio="fill" priority sizes="(min-width: 1024px) 58vw, 100vw" />
            </Parallax>
            <div className="relative flex flex-col overflow-hidden bg-ink-2 p-7 text-white sm:p-10 lg:col-span-5">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
              <ServiceIllustration slug={featured.slug} color="#a9b7ff" inView className="pointer-events-none absolute -bottom-6 -right-8 w-56 text-white/15" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/60">
                  Featured · Service {featured.number}
                </span>
                <Icon name={featured.icon} className="size-5 text-white/70" strokeWidth={1.5} />
              </div>
              <h2 id={`${featured.slug}-title`} className="mt-6 text-[clamp(1.8rem,2.8vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                {featured.title}
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">{featured.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {featured.features.items.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-3 text-[0.93rem] text-white/85">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#9aa6ff]" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${featured.slug}`}
                className="group mt-auto inline-flex items-center justify-between border-t border-white/15 pt-5 font-medium max-lg:mt-8"
              >
                Explore {featured.shortTitle.toLowerCase()}
                <span className="grid size-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </div>
          </article>
          </Tilt>

          {/* Numbered rows */}
          <ol className="mt-14 border-t border-ink" aria-label="More services">
            {rest.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.04} id={s.slug} className="scroll-mt-24 border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid items-center gap-x-6 gap-y-4 py-7 transition-colors duration-500 sm:grid-cols-[3rem_1fr_auto] lg:grid-cols-[3.5rem_1.25fr_1fr_11rem_3rem] lg:py-8"
                >
                  <span className="font-mono text-sm" style={{ color: serviceTheme[s.slug].color }}>{s.number}</span>
                  <div>
                    <h2 className="text-[1.55rem] font-medium leading-[1.1] tracking-[-0.035em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:text-[1.9rem]">
                      {s.title}
                    </h2>
                    <p className="mt-2 max-w-md text-[0.93rem] leading-relaxed text-ink-soft">{s.summary}</p>
                  </div>
                  <ul className="hidden space-y-1.5 lg:block">
                    {s.features.items.slice(0, 3).map((f) => (
                      <li key={f} className="flex gap-2 text-[0.86rem] text-ink-soft">
                        <span className="text-accent">—</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div
                    className="hidden rounded-[12px] p-2 text-ink/60 transition-transform duration-500 ease-out-expo group-hover:-rotate-2 group-hover:scale-105 lg:block"
                    style={{ background: serviceTheme[s.slug].tint }}
                  >
                    <ServiceIllustration slug={s.slug} color={serviceTheme[s.slug].color} inView className="h-auto w-full" />
                  </div>
                  <span className="hidden size-11 place-items-center justify-self-end rounded-full border border-line-strong transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white sm:grid">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagement model */}
      <section className="section-y bg-mist" aria-labelledby="engage-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Eyebrow>How engagements work</Eyebrow>
            <RevealWords id="engage-heading" text="Clear scope. *Fair* estimates." className="display-md mt-4" />
            <p className="mt-5 leading-relaxed text-ink-soft">
              Every project is different, so I don&apos;t publish fixed packages. After a short discovery conversation
              you receive a written estimate covering scope, milestones and cost — with no obligation.
            </p>
            <Photo name="handshake" ratio="wide" sizes="(min-width: 1024px) 38vw, 100vw" className="mt-8 rounded-[14px]" />
          </div>
          <ol className="relative lg:col-span-6 lg:col-start-7">
            {[
              ["Tell me about it", "Share your idea through the enquiry form — including a rough budget range, if you have one."],
              ["Discovery call", "We talk through goals, must-haves and constraints. I'll suggest the simplest approach that works."],
              ["Written estimate", "Scope, timeline and cost in writing. Work starts only once you're happy with it."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="relative flex gap-6 pb-10 last:pb-0">
                {i < 2 && <span aria-hidden="true" className="absolute left-[1.35rem] top-12 bottom-0 w-px bg-line-strong" />}
                <span className="grid size-11 shrink-0 place-items-center rounded-full font-mono text-xs text-white shadow-glow" style={{ background: ["#4563ff", "#8757ff", "#ff776b"][i] }}>
                  0{i + 1}
                </span>
                <div className="pt-2">
                  <h3 className="text-[1.25rem] font-medium tracking-[-0.025em]">{t}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={graph(professionalServiceSchema(services))} />
    </>
  );
}
