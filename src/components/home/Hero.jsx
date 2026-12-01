import Button from "@/components/shared/Button";
import Photo from "@/components/shared/Photo";
import Availability from "@/components/shared/Availability";
import ProjectMockup from "@/components/projects/ProjectMockup";
import SplitWords from "@/components/motion/SplitWords";
import HeroArt from "@/components/art/HeroArt";
import HeroVisual from "./HeroVisual";
import { getProject } from "@/data/projects";
import { siteConfig } from "@/config/site";

const STACK = ["JavaScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Sanity", "Stripe", "Cloudinary", "Vercel", "REST APIs"];

function CodeCard() {
  return (
    <div className="overflow-hidden rounded-[6px] bg-ink-2 font-mono text-[0.72rem] leading-[1.7] text-white/80 shadow-[0_30px_60px_-20px_rgba(135,87,255,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-[0.65rem] text-white/45">
        <span>project.js</span>
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-coral" />
          <span className="size-1.5 rounded-full bg-violet" />
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      </div>
      <pre className="whitespace-pre px-3.5 py-3">
        <span className="text-[#a9b7ff]">const</span> site = <span className="text-[#a9b7ff]">await</span> build({"{"}
        {"\n"}  idea: <span className="text-[#ffb3ab]">&quot;your business&quot;</span>,
        {"\n"}  stack: [<span className="text-[#ffb3ab]">&quot;Next.js&quot;</span>, <span className="text-[#ffb3ab]">&quot;Node&quot;</span>],
        {"\n"}  fast: <span className="text-[#c6b2ff]">true</span>,
        {"\n"}{"}"});
        {"\n"}
        <span className="text-white/40">{"// ✓ launched"}</span>
        <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-white/60" />
      </pre>
    </div>
  );
}

export default function Hero() {
  const taskpilot = getProject("taskpilot");
  return (
    <section className="relative overflow-hidden bg-paper pt-24 sm:pt-28">
      <HeroArt />
      <div className="container-x relative">
        <div className="grid items-center gap-12 pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 animate-fade">
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper">
                <span className="size-1.5 rounded-full bg-brand" />
                Independent Full Stack Developer
              </span>
              <Availability />
            </div>

            <h1 className="mt-7 text-[clamp(2.6rem,5.4vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              <SplitWords
                lines={[
                  [{ t: "Building " }, { t: "digital", className: "text-gradient" }],
                  [{ t: "experiences", className: "text-gradient" }, { t: " that" }],
                  [{ t: "move", accent: true, underline: true }, { t: " businesses" }],
                  [{ t: "forward." }],
                ]}
              />
            </h1>

            <p className="mt-6 max-w-lg text-[1.08rem] leading-relaxed text-ink-soft animate-page-in [animation-delay:650ms]">
              I design and develop modern websites and web applications for businesses, startups and individuals —
              turning complex requirements into simple, reliable products, from first idea to launch.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 animate-page-in [animation-delay:750ms]">
              <Button href="/contact" size="lg" variant="brand">
                Start a Project
              </Button>
              <Button href="/projects" size="lg" variant="outline">
                Explore My Work
              </Button>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 border-t border-line pt-5 animate-page-in [animation-delay:850ms]">
              {[
                ["Role", siteConfig.role, "bg-accent"],
                ["Focus", "Web apps & sites", "bg-violet"],
                ["Stack", "React · Next · Node", "bg-coral"],
              ].map(([k, v, dot]) => (
                <div key={k} className="pr-3">
                  <dt className="eyebrow flex items-center gap-1.5 !text-[0.62rem]">
                    <span className={`size-1.5 rounded-full ${dot}`} />
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-[0.88rem] font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual composition */}
          <div className="relative z-10 lg:col-span-6 lg:pl-6">
            <HeroVisual
              photo={<Photo name="sketchWireframe" ratio="fill" priority sizes="(min-width: 1024px) 40vw, 80vw" />}
              mockup={
                <div className="rounded-[6px] shadow-[0_40px_80px_-30px_rgba(69,99,255,0.5)]">
                  <ProjectMockup project={taskpilot} />
                </div>
              }
              code={<CodeCard />}
              badge={
                <span className="relative grid size-[5.5rem] place-items-center rounded-full bg-brand text-center font-mono text-[0.6rem] uppercase leading-tight tracking-[0.12em] text-white shadow-glow">
                  <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow">
                    <defs>
                      <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                    </defs>
                    <text fontSize="8.5" letterSpacing="3" fill="white" fillOpacity="0.75" fontFamily="monospace">
                      <textPath href="#badge-circle">DESIGN · BUILD · LAUNCH · SUPPORT ·</textPath>
                    </text>
                  </svg>
                  Idea
                  <br />→ Launch
                </span>
              }
            />
          </div>
        </div>
      </div>

      {/* Stack ticker */}
      <div className="relative border-y border-line bg-surface/80 py-4 backdrop-blur" aria-label="Technologies I work with">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]" aria-hidden="true">
          {[...STACK, ...STACK].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-[0.8rem] uppercase tracking-[0.12em] text-ink-soft">
              {t}
              <span className={i % 3 === 0 ? "text-accent" : i % 3 === 1 ? "text-violet" : "text-coral"}>✦</span>
            </span>
          ))}
        </div>
        <p className="sr-only">{STACK.join(", ")}</p>
      </div>
    </section>
  );
}
