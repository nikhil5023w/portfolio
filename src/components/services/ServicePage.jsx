import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import Photo from "@/components/shared/Photo";
import Parallax from "@/components/shared/Parallax";
import Button from "@/components/shared/Button";
import CtaBand from "@/components/shared/CtaBand";
import FaqList from "@/components/shared/FaqList";
import JsonLd from "@/components/shared/JsonLd";
import Icon from "@/components/shared/Icon";
import Reveal, { Stagger, StaggerItem } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import ProjectShowcase, { ProjectTile } from "@/components/projects/ProjectShowcase";
import { getService, services } from "@/data/services";
import { getProject } from "@/data/projects";
import { getPost } from "@/data/blog";
import { createMetadata, faqSchema, graph, serviceSchema } from "@/lib/seo";
import { formatDate, cn } from "@/lib/utils";
import { serviceTheme } from "@/data/theme";
import ServiceIllustration from "@/components/art/ServiceIllustration";
import RevealWords from "@/components/motion/RevealWords";
import { DrawPath } from "@/components/motion/DrawPath";

export function serviceMetadata(slug) {
  const s = getService(slug);
  if (!s) return {};
  return createMetadata({
    title: s.seo.title,
    description: s.seo.description,
    path: `/services/${s.slug}`,
    image: s.hero.image,
  });
}

export default function ServicePage({ slug }) {
  const s = getService(slug);
  if (!s) notFound();

  const projects = s.relatedProjects.map(getProject).filter(Boolean);
  const posts = s.relatedPosts.map(getPost).filter(Boolean);
  const others = services.filter((o) => o.slug !== s.slug);
  const [leadBuild, ...builds] = s.builds.items;
  const theme = serviceTheme[s.slug];

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: s.shortTitle, href: `/services/${s.slug}` },
        ]}
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        intro={s.hero.intro}
        images={[s.hero.image, s.hero.secondaryImage]}
        art="waves"
        tone=""
        style={{ background: `linear-gradient(180deg, ${theme.tint} 0%, #fafaf7 100%)` }}
        badge={<ServiceIllustration slug={s.slug} color={theme.color} playKey={s.slug} className="h-auto w-full text-ink/70" />}
        meta={[
          ["Service", `${s.number} / 06`],
          ["Capabilities", `${s.features.items.length} included`],
          ["Examples", `${projects.length} concept${projects.length === 1 ? "" : "s"}`],
          ["Questions", `${s.faqs.length} answered below`],
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/contact">Discuss your project</Button>
          <span className="inline-flex items-center gap-2 text-sm text-muted">
            <Icon name={s.icon} className="size-4" style={{ color: theme.color }} strokeWidth={1.6} />
            {s.shortTitle}
          </span>
        </div>
      </PageHero>

      {/* Introduction + problems */}
      <section className="section-y bg-surface" aria-labelledby="intro-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Eyebrow index="01">Introduction</Eyebrow>
              <RevealWords id="intro-heading" text={s.introduction.heading} className="display-md mt-4" />
              <div className="mt-6 space-y-4 leading-[1.75] text-ink-soft">
                {s.introduction.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[14px] p-6 sm:p-9 lg:col-span-7" style={{ background: theme.tint }}>
            <Eyebrow index="02">Business problems addressed</Eyebrow>
            <h2 className="display-sm mt-4">{s.problems.heading}</h2>
            <Stagger as="ol" className="mt-8">
              {s.problems.items.map((p, i) => (
                <StaggerItem as="li" key={p.title} className="grid grid-cols-[3rem_1fr] border-t border-line-strong py-6">
                  <span className="accent-serif text-[2.4rem] leading-none" style={{ color: theme.color }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.15rem] font-medium tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* What I can build — bento */}
      <section className="section-y bg-paper" aria-labelledby="builds-heading">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow index="03">What I can build</Eyebrow>
              <RevealWords id="builds-heading" text={s.builds.heading} className="display-md mt-4" />
            </div>
          </div>
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <StaggerItem className="group relative min-h-[20rem] overflow-hidden rounded-[14px] bg-ink sm:col-span-2 lg:col-span-6 lg:row-span-2">
              <Photo
                name={s.hero.image}
                ratio="fill"
                sizes="(min-width: 1024px) 50vw, 100vw"
                imgClassName="opacity-80 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
                <span className="font-mono text-[0.7rem] text-white/70">{s.number}.1</span>
                <h3 className="mt-3 text-[1.8rem] font-medium leading-tight tracking-[-0.035em]">{leadBuild.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-white/80">{leadBuild.text}</p>
              </div>
            </StaggerItem>
            {builds.map((b, i) => {
              const wide = i === builds.length - 1;
              return (
                <StaggerItem
                  key={b.title}
                  className={cn(
                    "group rounded-[14px] p-6 transition-all duration-500 ease-out-expo sm:p-7",
                    wide
                      ? "bg-brand text-white sm:col-span-2 lg:col-span-12 lg:flex lg:items-center lg:gap-10"
                      : "bg-surface hover:-translate-y-1 hover:shadow-glow lg:col-span-3"
                  )}
                >
                  <span className={cn("font-mono text-[0.7rem]", wide ? "text-white/70" : "text-muted")}>
                    {s.number}.{i + 2}
                  </span>
                  <h3 className={cn("text-[1.15rem] font-medium tracking-[-0.02em]", wide ? "mt-2 lg:mt-0 lg:min-w-[16rem] lg:text-[1.4rem]" : "mt-5")}>
                    {b.title}
                  </h3>
                  <p className={cn("mt-2 text-[0.93rem] leading-relaxed lg:mt-0", wide ? "text-white/85" : "text-ink-soft lg:mt-2")}>{b.text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Features — split with parallax photo */}
      <section className="section-y bg-sand" aria-labelledby="features-heading">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Parallax distance={35} className="aspect-[4/5] overflow-hidden rounded-[14px]">
              <Photo name={s.hero.secondaryImage} ratio="fill" sizes="(min-width: 1024px) 38vw, 100vw" />
            </Parallax>
            <div className="absolute -bottom-5 -right-3 bg-surface px-5 py-4 shadow-[0_20px_40px_-25px_rgba(0,0,0,0.4)] sm:-right-6">
              <p className="text-[2rem] font-medium leading-none tracking-[-0.04em]">{s.features.items.length}</p>
              <p className="eyebrow mt-1 !text-[0.62rem]">Capabilities included</p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="04">Features & capabilities</Eyebrow>
            <h2 id="features-heading" className="display-md mt-4">
              {s.features.heading}
            </h2>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {s.features.items.map((f) => (
                <li key={f} className="flex gap-3 border-b border-line-strong/70 py-3.5">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0" style={{ color: theme.color }} />
                  <span className="text-[0.95rem] leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach — horizontal stepper */}
      <section className="section-y-sm bg-surface" aria-labelledby="approach-heading">
        <div className="container-x">
          <Eyebrow index="05">Development approach</Eyebrow>
          <h2 id="approach-heading" className="display-md mt-4 max-w-3xl">
            {s.approach.heading}
          </h2>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <svg aria-hidden="true" viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute left-0 right-0 top-0 hidden h-[2.2rem] w-full lg:block" fill="none">
              <DrawPath d="M0 20 C 125 0, 125 40, 250 20 S 375 0, 500 20 S 625 40, 750 20 S 875 0, 1000 20" stroke={theme.color} strokeWidth="2" vectorEffect="non-scaling-stroke" duration={1.8} />
            </svg>
            {s.approach.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.12} className="relative">
                <span className="relative z-10 grid size-[2.2rem] place-items-center rounded-full font-mono text-[0.7rem] text-white shadow-glow" style={{ background: theme.color }}>
                  0{i + 1}
                </span>
                <h3 className="mt-5 text-[1.15rem] font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Relevant projects */}
      {projects.length > 0 && (
        <section className="section-y bg-paper" aria-labelledby="examples-heading">
          <div className="container-x">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6">
              <div>
                <Eyebrow index="06">Relevant examples</Eyebrow>
                <h2 id="examples-heading" className="display-md mt-4">
                  Concepts in this <span className="accent-serif">space</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">
                Self-initiated concept projects that explore how I&apos;d approach this kind of work.
              </p>
            </div>
            <ProjectShowcase project={projects[0]} index={0} />
            {projects.length > 1 && (
              <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects.slice(1).map((p) => (
                  <ProjectTile key={p.slug} project={p} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ + reading */}
      <section className="section-y bg-surface" aria-labelledby="faq-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="07">FAQ</Eyebrow>
            <h2 id="faq-heading" className="display-md mt-4">
              Common <span className="accent-serif">questions</span>
            </h2>
            {posts.length > 0 && (
              <div className="mt-10 bg-mist p-5">
                <p className="eyebrow">Further reading</p>
                <ul className="mt-3 space-y-3">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className="group block border-t border-line-strong pt-3">
                        <span className="font-medium leading-snug transition-colors group-hover:text-accent">{post.title}</span>
                        <span className="mt-1 block text-sm text-muted">{formatDate(post.publishedAt)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* Other services */}
      <nav className="border-t border-line bg-paper py-10" aria-label="Other services">
        <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="eyebrow">Other services</p>
          <ul className="flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {o.shortTitle}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand
        eyebrow={`${s.shortTitle} enquiry`}
        title={s.cta.heading}
        text={s.cta.text}
        image={s.hero.secondaryImage}
        secondaryImage={s.hero.image}
      />
      <JsonLd data={graph(serviceSchema(s), faqSchema(s.faqs))} />
    </>
  );
}
