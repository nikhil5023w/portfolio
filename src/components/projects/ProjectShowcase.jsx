import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Photo from "@/components/shared/Photo";
import { ImageReveal } from "@/components/shared/Reveal";
import ProjectMockup from "./ProjectMockup";
import StatusTag from "./StatusTag";
import CursorLabel from "@/components/motion/CursorLabel";
import { DrawPath } from "@/components/motion/DrawPath";
import { cn } from "@/lib/utils";

/**
 * Large editorial project row: layered photo + interface on one side,
 * rich project details on the other. Place inside an element with
 * `data-flip="true"` to mirror the layout (used for alternating rows,
 * including after client-side filtering).
 */
export default function ProjectShowcase({ project: p, index, headingLevel = "h3", priority = false }) {
  const Heading = headingLevel;
  const num = String(index + 1).padStart(2, "0");
  return (
    <article className="group/sc grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Media */}
      <ImageReveal className="relative lg:col-span-7 [[data-flip=true]_&]:lg:order-2">
        {/* accent glow + corner arc */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-[32px] opacity-50 blur-2xl transition-opacity duration-700 group-hover/sc:opacity-80 sm:-inset-6"
          style={{ background: `radial-gradient(60% 60% at 50% 50%, ${p.mockup.accent}55, transparent 70%)` }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute -right-5 -top-5 z-10 hidden size-24 sm:block [[data-flip=true]_&]:-left-5 [[data-flip=true]_&]:right-auto [[data-flip=true]_&]:-scale-x-100"
          fill="none"
        >
          <DrawPath d="M10 10 H80 A30 30 0 0 1 110 40 V110" stroke={p.mockup.accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="110" cy="110" r="4" fill={p.mockup.accent} />
        </svg>
        <CursorLabel label="View case" color={p.mockup.accent}>
        <Link
          href={`/projects/${p.slug}`}
          aria-label={`View ${p.name} — ${p.type}`}
          className="relative block aspect-[5/4] overflow-hidden rounded-[10px] sm:aspect-[4/3]"
          style={{ background: p.mockup.tint }}
        >
          <Photo
            name={p.heroImage}
            ratio="fill"
            priority={priority}
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="!absolute inset-y-0 left-0 w-[62%] [[data-flip=true]_&]:left-auto [[data-flip=true]_&]:right-0"
            imgClassName="transition-transform duration-[1.6s] ease-out-expo group-hover/sc:scale-[1.07]"
          />
          <div className="absolute bottom-[9%] right-[5%] w-[80%] transition-transform duration-700 ease-out-expo group-hover/sc:-translate-y-3 group-hover/sc:scale-[1.02] [[data-flip=true]_&]:left-[5%] [[data-flip=true]_&]:right-auto">
            <div className="rounded-[6px]" style={{ boxShadow: `0 40px 80px -35px ${p.mockup.accent}` }}>
              <ProjectMockup project={p} />
            </div>
          </div>
          <StatusTag status={p.status} className="absolute left-4 top-4" />
        </Link>
        </CursorLabel>
      </ImageReveal>

      {/* Details */}
      <div className="lg:col-span-5 [[data-flip=true]_&]:lg:order-1">
        <div className="flex items-baseline gap-4">
          <span
            className="text-[3.5rem] font-medium leading-none tracking-[-0.05em] text-transparent sm:text-[4.5rem]"
            style={{ WebkitTextStroke: `1.5px ${p.mockup.accent}` }}
          >
            {num}
          </span>
          <p
            className="rounded-full px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] transition-transform duration-500 group-hover/sc:translate-x-1"
            style={{ background: `${p.mockup.accent}1f`, color: p.mockup.accent }}
          >
            {p.industry}
            {p.category !== p.industry && ` · ${p.category}`}
          </p>
        </div>
        <Heading className="mt-4 text-[2.2rem] font-medium leading-none tracking-[-0.04em] sm:text-[2.8rem]">
          <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent">
            {p.name}
          </Link>
        </Heading>
        <p className="mt-2 accent-serif text-xl" style={{ color: p.mockup.accent }}>
          {p.tagline}
        </p>
        <p className="mt-5 leading-relaxed text-ink-soft">{p.shortDescription}</p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {p.features.slice(0, 4).map((f) => (
            <li key={f.title} className="flex items-start gap-2 text-[0.92rem]">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" style={{ color: p.mockup.accent }} />
              {f.title}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.technologies.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full bg-mist px-2.5 py-1 text-[0.72rem] text-ink-soft">
                {t}
              </li>
            ))}
          </ul>
          <Link
            href={`/projects/${p.slug}`}
            className="group/l inline-flex items-center gap-1.5 text-sm font-medium"
            tabIndex={-1}
          >
            <span className="link-underline">View project</span>
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Cinematic full-width lead project. */
export function ProjectFeature({ project: p, priority = false }) {
  return (
    <article className="group/sc relative">
      <ImageReveal>
        <CursorLabel label="Explore" color={p.mockup.accent}>
        <Link
          href={`/projects/${p.slug}`}
          aria-label={`View ${p.name} — ${p.type}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-[12px] sm:aspect-[16/10] lg:aspect-[21/10]"
        >
          <Photo
            name={p.heroImage}
            ratio="fill"
            priority={priority}
            sizes="100vw"
            imgClassName="transition-transform duration-[1.8s] ease-out-expo group-hover/sc:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/5 to-transparent" />
          <svg aria-hidden="true" viewBox="0 0 1000 480" preserveAspectRatio="none" className="absolute inset-0 hidden size-full sm:block" fill="none">
            <DrawPath
              d="M-10 380 C 200 300, 320 460, 520 330 S 820 120, 1010 180"
              stroke="white"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              duration={2.2}
            />
          </svg>
          <div className="absolute bottom-[6%] right-[4%] w-[88%] transition-transform duration-700 ease-out-expo group-hover/sc:-translate-y-3 sm:w-[62%] lg:w-[54%]">
            <div className="rounded-[6px] shadow-[0_50px_90px_-35px_rgba(0,0,0,0.6)]">
              <ProjectMockup project={p} />
            </div>
          </div>
          <StatusTag status={p.status} className="absolute left-4 top-4" />
        </Link>
        </CursorLabel>
      </ImageReveal>
      <div className="relative z-10 -mt-16 mx-3 max-w-xl overflow-hidden rounded-[10px] bg-surface p-6 shadow-glow sm:mx-8 sm:-mt-28 sm:p-8 lg:-mt-40 lg:ml-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
        <div className="flex items-baseline justify-between gap-4">
          <p className="eyebrow">
            <span className="text-accent">01</span> · {p.industry} · {p.type}
          </p>
        </div>
        <h3 className="mt-4 text-[2.4rem] font-medium leading-none tracking-[-0.045em] sm:text-[3.2rem]">
          <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent">
            {p.name}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-ink-soft">{p.shortDescription}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/projects/${p.slug}`} className="group/l inline-flex items-center gap-1.5 font-medium">
            <span className="link-underline">Explore the concept</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <span className="text-sm text-muted">{p.technologies.slice(0, 3).join(" · ")}</span>
        </div>
      </div>
    </article>
  );
}

/** Compact tile for rails and "related" lists. */
export function ProjectTile({ project: p, className }) {
  return (
    <article className={cn("group/t", className)}>
      <Link href={`/projects/${p.slug}`} className="block" aria-label={`View ${p.name} — ${p.type}`}>
        <div
          className="relative aspect-[4/3] overflow-hidden rounded-[10px] transition-shadow duration-500 group-hover/t:shadow-glow"
          style={{ background: p.mockup.tint }}
        >
          <Photo
            name={p.gallery[0]}
            ratio="fill"
            sizes="(min-width: 1024px) 30vw, 80vw"
            className="!absolute inset-x-0 top-0 h-[55%]"
            imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover/t:scale-105"
          />
          <div className="absolute inset-x-[7%] bottom-[7%] transition-transform duration-700 ease-out-expo group-hover/t:-translate-y-2">
            <ProjectMockup project={p} />
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow !text-[0.64rem]">{p.industry}</p>
            <h3 className="mt-1.5 text-xl font-medium tracking-[-0.03em] transition-colors group-hover/t:text-accent">{p.name}</h3>
            <p className="text-sm text-muted">{p.type}</p>
          </div>
          <span className="relative mt-1 grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line-strong transition-all duration-300 group-hover/t:rotate-45 group-hover/t:border-transparent group-hover/t:text-white">
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full transition-transform duration-300 group-hover/t:scale-100"
              style={{ background: p.mockup.accent }}
            />
            <ArrowUpRight aria-hidden="true" className="relative size-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
