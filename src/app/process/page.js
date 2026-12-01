import PageHero from "@/components/shared/PageHero";
import Photo from "@/components/shared/Photo";
import CtaBand from "@/components/shared/CtaBand";
import FaqList from "@/components/shared/FaqList";
import JsonLd from "@/components/shared/JsonLd";
import Reveal, { ImageReveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { processSteps } from "@/data/content";
import { createMetadata, faqSchema, graph } from "@/lib/seo";
import { cn } from "@/lib/utils";
import ProcessPath from "@/components/art/ProcessPath";
import StageGlyph from "@/components/art/StageGlyph";
import RevealWords from "@/components/motion/RevealWords";

const STAGE_COLORS = ["#4563ff", "#8757ff", "#ff776b"];

export const metadata = createMetadata({
  title: "My Web Development Process",
  description:
    "How I take a website or web application from first conversation to launch: discovery, planning, UI/UX design, development, testing and ongoing support.",
  path: "/process",
  image: "stickyPlanning",
});

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused business website is usually a matter of weeks, while web applications and booking systems take longer because there's more logic and testing involved. You'll get a milestone timeline after discovery, before any commitment.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A clear idea of your goals, any existing brand assets (logo, colours, photos), access to your current website or domain if you have one, and a person who can make decisions and give feedback. If you don't have content yet, we can plan it together.",
  },
  {
    q: "How do payments work?",
    a: "Projects are usually split into milestones — a deposit to begin, then payments tied to agreed stages such as design approval and launch. The exact structure is set out in the written estimate.",
  },
  {
    q: "Can I make changes during the project?",
    a: "Yes. Small adjustments are part of normal feedback rounds. Larger changes that affect scope are discussed openly, with any effect on time or cost agreed before I act on them.",
  },
  {
    q: "What happens after launch?",
    a: "I fix any launch issues and remain available for questions. If you'd like ongoing help — updates, improvements or new features — I offer maintenance and support arrangements.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Process", href: "/process" }]}
        eyebrow="Process"
        title="A calm, *predictable* way to build."
        intro="Good projects rarely fail because of code. They fail because of unclear goals, surprises and silence. My process is designed to remove all three."
        images={["stickyPlanning", "checklist"]}
        art="steps"
        tone="bg-peach"
        meta={[
          ["Stages", "6"],
          ["Contact", "One person, direct"],
          ["Updates", "Live preview link"],
          ["After launch", "Support available"],
        ]}
      />

      {/* Sticky step index */}
      <nav aria-label="Process steps" className="sticky top-0 z-30 border-y border-line bg-surface/95 backdrop-blur">
        <ol className="container-x rail flex overflow-x-auto">
          {processSteps.map((s) => (
            <li key={s.number} className="shrink-0 border-r border-line last:border-r-0 lg:flex-1">
              <a href={`#step-${s.number}`} className="group flex items-baseline gap-2 px-4 py-3.5 text-[0.88rem] transition-colors hover:bg-lavender">
                <span className="font-mono text-[0.68rem]" style={{ color: STAGE_COLORS[(Number(s.number) - 1) % 3] }}>{s.number}</span>
                <span className="whitespace-nowrap font-medium transition-colors group-hover:text-accent">{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Steps — alternating editorial rows */}
      <section className="section-y bg-paper" aria-label="Six stages">
        <div className="container-x">
          <ProcessPath>
          <div className="space-y-16 sm:space-y-24">
          {processSteps.map((s, i) => {
            const flip = i % 2 === 1;
            const color = STAGE_COLORS[i % 3];
            return (
              <article id={`step-${s.number}`} key={s.number} className="grid scroll-mt-32 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <ImageReveal className={cn("relative lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                  <div className="overflow-hidden rounded-[14px]" style={{ boxShadow: `0 40px 70px -40px ${color}` }}>
                    <Photo name={s.image} ratio="landscape" sizes="(min-width: 1024px) 40vw, 100vw" imgClassName="transition-transform duration-[1.4s] ease-out-expo hover:scale-105" />
                  </div>
                  <span className="absolute -top-4 left-4 rounded-full px-3 py-1.5 font-mono text-[0.7rem] text-white" style={{ background: color }}>
                    Stage {s.number}
                  </span>
                  <div className="absolute -bottom-6 right-4 rounded-[12px] bg-surface p-3 shadow-glow">
                    <StageGlyph index={i} color={color} className="h-12 w-auto text-ink/60" />
                  </div>
                </ImageReveal>
                <Reveal className={cn("lg:col-span-6", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                  <div className="flex items-baseline gap-5">
                    <span
                      className="text-[4rem] font-medium leading-none tracking-[-0.05em] text-transparent sm:text-[5.5rem]"
                      style={{ WebkitTextStroke: `1.5px ${color}` }}
                    >
                      {s.number}
                    </span>
                    <h2 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.035em]">{s.title}</h2>
                  </div>
                  <p className="mt-3 font-medium text-ink">{s.short}</p>
                  <p className="mt-3 leading-[1.75] text-ink-soft">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Deliverables">
                    {s.deliverables.map((d) => (
                      <li key={d} className="rounded-full px-3.5 py-1.5 text-[0.82rem]" style={{ background: `${color}14`, color }}>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
          </div>
          </ProcessPath>
        </div>
      </section>

      {/* What to expect — contrast band */}
      <section className="section-y-sm relative overflow-hidden bg-ink-2 text-white" aria-labelledby="expect-heading">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(135,87,255,0.35),transparent_65%)]" />
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow !text-white/60">What to expect</p>
            <h2 id="expect-heading" className="display-md mt-4">
              Communication you <span className="accent-serif text-[#9aa6ff]">don&apos;t</span> chase.
            </h2>
          </div>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {[
              ["One point of contact", "You talk to me directly. No relaying requirements through a project manager."],
              ["Regular updates", "Short written progress notes at an agreed rhythm, plus a live preview link."],
              ["Decisions in writing", "Scope, changes and approvals are confirmed in writing to avoid misunderstandings."],
              ["Clear handover", "Access, documentation and a walkthrough so you're never locked in."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05} className="border-t border-white/15 pt-4">
                <h3 className="font-medium">{t}</h3>
                <p className="mt-1.5 text-[0.94rem] leading-relaxed text-white/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-surface" aria-labelledby="process-faq-heading">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <RevealWords id="process-faq-heading" text="Process *questions*" className="display-md mt-4" />
            <Photo name="meetingLaptop" ratio="landscape" sizes="30vw" className="mt-8 hidden lg:block" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <CtaBand eyebrow="Stage 01 starts here" title="Ready for the *discovery* conversation?" />
      <JsonLd data={graph(faqSchema(faqs))} />
    </>
  );
}
