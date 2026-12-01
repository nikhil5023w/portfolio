import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Photo from "@/components/shared/Photo";
import Parallax from "@/components/shared/Parallax";
import Button from "@/components/shared/Button";
import CtaBand from "@/components/shared/CtaBand";
import Reveal, { ImageReveal, Stagger, StaggerItem } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import ProjectMockup from "@/components/projects/ProjectMockup";
import StatusTag from "@/components/projects/StatusTag";
import { projects, getProject, getAdjacentProjects } from "@/data/projects";
import { getService } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { DrawPath, PopIn } from "@/components/motion/DrawPath";
import CursorLabel from "@/components/motion/CursorLabel";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return createMetadata({
    title: `${p.name}: ${p.industry} Concept Project`,
    description: `${p.shortDescription} A concept project by Nikhil Singh.`.slice(0, 160),
    path: `/projects/${p.slug}`,
    image: p.heroImage,
  });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const { prev, next } = getAdjacentProjects(p.slug);
  const relatedServices = p.services.map(getService).filter(Boolean);
  const accent = p.mockup.accent;

  return (
    <>
      {/* Hero — split */}
      <section className="relative overflow-hidden bg-paper pt-24 sm:pt-28">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { label: "Projects", href: "/projects" },
              { label: p.name, href: `/projects/${p.slug}` },
            ]}
            className="mb-8"
          />
          <div className="grid gap-10 pb-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 animate-fade">
                <StatusTag status={p.status} />
                <span className="eyebrow">{p.industry}</span>
              </div>
              <h1 className="mt-5 text-[clamp(3rem,7vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.055em]">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span className="block animate-rise [animation-delay:80ms]">{p.name}</span>
                </span>
              </h1>
              <p className="mt-4 accent-serif text-[1.6rem] leading-tight animate-page-in [animation-delay:200ms]" style={{ color: accent }}>
                {p.tagline}
              </p>
              <p className="mt-5 leading-relaxed text-ink-soft animate-page-in [animation-delay:260ms]">{p.shortDescription}</p>
              <dl className="mt-7 grid grid-cols-2 border-t border-line animate-page-in [animation-delay:320ms]">
                {[
                  ["Type", p.type],
                  ["Category", p.category],
                  ["Status", p.status],
                  ["Stack", p.technologies.slice(0, 2).join(" · ")],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-line py-3 pr-3">
                    <dt className="eyebrow !text-[0.62rem]">{k}</dt>
                    <dd className="mt-1 text-[0.92rem] font-medium leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[16px] p-5 sm:p-10" style={{ background: p.mockup.tint, boxShadow: `0 50px 90px -50px ${accent}` }}>
                <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 size-full" fill="none">
                  <DrawPath d="M-10 250 C 80 180, 160 300, 260 200 S 380 60, 410 90" stroke={accent} strokeWidth="2" vectorEffect="non-scaling-stroke" duration={2} />
                  <DrawPath d="M300 -10 A 120 120 0 0 0 410 120" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" delay={0.4} />
                  <PopIn cx="260" cy="200" r="5" fill={accent} delay={1.4} />
                </svg>
                <Photo name={p.heroImage} ratio="fill" priority sizes="(min-width: 1024px) 58vw, 100vw" className="!absolute inset-y-0 right-0 w-[70%]" />
                <div className="relative w-[96%] animate-page-in [animation-delay:350ms] sm:w-[90%]">
                  <ProjectMockup project={p} />
                </div>
              </div>
              <p className="eyebrow mt-3 !text-[0.62rem]">Interface concept — illustrative preview, not a live product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + fact sheet */}
      <section className="section-y bg-surface" aria-labelledby="overview-heading">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Eyebrow index="01">Overview</Eyebrow>
            <h2 id="overview-heading" className="sr-only">
              Overview
            </h2>
            <p className="mt-5 text-[clamp(1.35rem,2.1vw,1.85rem)] font-medium leading-[1.3] tracking-[-0.025em]">{p.overview[0]}</p>
            {p.overview.slice(1).map((para, i) => (
              <p key={i} className="mt-5 leading-[1.8] text-ink-soft">
                {para}
              </p>
            ))}
          </div>
          <aside
            className="relative h-fit overflow-hidden rounded-[14px] p-6 sm:p-7 lg:col-span-4 lg:col-start-9 lg:sticky lg:top-24"
            style={{ background: p.mockup.tint }}
            aria-label="Fact sheet"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
            <p className="eyebrow">Fact sheet</p>
            <dl className="mt-4 space-y-4 text-[0.93rem]">
              <div>
                <dt className="text-muted">Project type</dt>
                <dd className="mt-0.5 font-medium">{p.type}</dd>
              </div>
              <div>
                <dt className="text-muted">Technologies</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded-full bg-surface px-2.5 py-1 text-[0.78rem]">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
              {relatedServices.length > 0 && (
                <div>
                  <dt className="text-muted">Related services</dt>
                  <dd className="mt-1 space-y-1">
                    {relatedServices.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-1 font-medium hover:text-accent">
                        {s.shortTitle} <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </section>

      {/* Challenges vs solution — contrast panels */}
      <section className="bg-paper py-3" aria-label="Challenges and proposed solution">
        <div className="container-x grid gap-3 lg:grid-cols-2">
          <div className="rounded-[16px] bg-surface p-7 sm:p-10">
            <Eyebrow index="02">Challenges</Eyebrow>
            <h2 className="display-sm mt-4">
              The <span className="accent-serif">problem</span> space
            </h2>
            <ol className="mt-8">
              {p.challenges.map((c, i) => (
                <Reveal as="li" key={i} delay={i * 0.05} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-4">
                  <span className="pt-1 font-mono text-xs text-muted">0{i + 1}</span>
                  <p className="leading-relaxed text-ink-soft">{c}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div
            className="relative overflow-hidden rounded-[16px] p-7 text-white sm:p-10"
            style={{ background: `linear-gradient(145deg, #1f1f24 35%, ${accent})` }}
          >
            <p className="eyebrow !text-white/60">
              <span className="text-white">(03)</span>&nbsp;&nbsp;Proposed solution
            </p>
            <h2 className="display-sm mt-4">
              The <span className="accent-serif">approach</span>
            </h2>
            <p className="mt-8 text-[1.08rem] leading-relaxed text-white/90">{p.solution.summary}</p>
            <ul className="mt-6 space-y-3">
              {p.solution.points.map((pt) => (
                <li key={pt} className="flex gap-3 border-t border-white/10 pt-3 leading-relaxed text-white/75">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-white" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Large interface view */}
      <section className="section-y bg-paper" aria-label={`${p.name} interface`}>
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[18px] px-4 py-10 sm:px-14 sm:py-16" style={{ background: p.mockup.tint }}>
            <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
            <ImageReveal className="relative mx-auto max-w-5xl">
              <ProjectMockup project={p} />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Gallery collage */}
      <section className="pb-16 sm:pb-24" aria-label={`${p.name} visual direction`}>
        <div className="container-x grid gap-3 sm:grid-cols-12">
          <div className="flex flex-col justify-between bg-surface p-6 sm:col-span-4">
            <div>
              <Eyebrow index="04">Visual direction</Eyebrow>
              <p className="mt-4 leading-relaxed text-ink-soft">
                The mood for {p.name}: photography that sets the tone for the {p.industry.toLowerCase()} audience it&apos;s designed for.
              </p>
            </div>
            <p className="eyebrow mt-6 !text-[0.6rem]">Stock photography · Unsplash</p>
          </div>
          <Parallax distance={30} className="aspect-[4/3] sm:col-span-8 sm:aspect-auto sm:min-h-[22rem]">
            <Photo name={p.gallery[0]} ratio="fill" sizes="(min-width: 640px) 66vw, 100vw" />
          </Parallax>
          <ImageReveal className="sm:col-span-5">
            <Photo name={p.gallery[1]} ratio="landscape" sizes="(min-width: 640px) 42vw, 100vw" />
          </ImageReveal>
          <ImageReveal className="sm:col-span-7" delay={0.1}>
            <Photo name={p.gallery[2]} ratio="fill" sizes="(min-width: 640px) 58vw, 100vw" className="!relative aspect-[4/3] sm:aspect-auto sm:h-full" />
          </ImageReveal>
        </div>
      </section>

      {/* Features — bento */}
      <section className="section-y bg-sand" aria-labelledby="features-heading">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow index="05">Key features</Eyebrow>
              <h2 id="features-heading" className="display-md mt-4">
                What {p.name} <span className="accent-serif">does</span>
              </h2>
            </div>
          </div>
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {p.features.map((f, i) => (
              <StaggerItem
                key={f.title}
                style={i === 5 ? { background: accent } : undefined}
                className={cn(
                  "rounded-[4px] p-6 sm:p-7",
                  i === 0 ? "bg-ink-2 text-white lg:col-span-6" : i === 1 ? "bg-surface lg:col-span-6" : "bg-surface lg:col-span-3",
                  i === 5 && "text-white"
                )}
              >
                <span className={cn("font-mono text-xs", i === 0 || i === 5 ? "text-white/60" : "text-accent")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={cn("mt-5 font-medium tracking-[-0.025em]", i < 2 ? "text-[1.5rem]" : "text-[1.12rem]")}>{f.title}</h3>
                <p className={cn("mt-2 text-[0.93rem] leading-relaxed", i === 0 || i === 5 ? "text-white/75" : "text-ink-soft")}>
                  {f.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
          {relatedServices.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="text-[0.95rem] text-ink-soft">Need something like {p.name}?</span>
              {relatedServices.map((s) => (
                <Button key={s.slug} href={`/services/${s.slug}`} variant="outline" size="sm">
                  {s.shortTitle}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Next project teaser */}
      <nav aria-label="More projects" className="bg-surface">
        <CursorLabel label="Next case" color={next.mockup.accent}>
        <Link href={`/projects/${next.slug}`} className="group block">
          <div className="container-x grid items-center gap-8 py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Next project →</p>
              <svg aria-hidden="true" viewBox="0 0 220 40" className="mt-3 h-8 w-44" fill="none">
                <DrawPath d="M2 30 C 60 4, 120 40, 200 14" stroke={next.mockup.accent} strokeWidth="2" strokeLinecap="round" />
                <DrawPath d="M188 6 L202 14 L190 24" stroke={next.mockup.accent} strokeWidth="2" strokeLinecap="round" delay={1.2} duration={0.5} />
              </svg>
              <p className="mt-3 text-[clamp(2.6rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em] transition-colors group-hover:text-accent">
                {next.name}
              </p>
              <p className="mt-2 text-muted">
                {next.industry} · {next.type}
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[16px] p-6 lg:col-span-7" style={{ background: next.mockup.tint }}>
              <div className="transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-[1.02]">
                <ProjectMockup project={next} />
              </div>
            </div>
          </div>
        </Link>
        </CursorLabel>
        <div className="container-x border-t border-line py-5">
          <Link href={`/projects/${prev.slug}`} className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
            <ArrowLeft aria-hidden="true" className="size-4" /> Previous: {prev.name}
          </Link>
        </div>
      </nav>

      <CtaBand
        eyebrow="Build it for real"
        title={`Want something *like ${p.name}* for your business?`}
        text="I can adapt the thinking behind this concept to your business — your content, your workflows and your customers."
        image={p.gallery[0]}
        secondaryImage={p.heroImage}
      />
    </>
  );
}
