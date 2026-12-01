import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "@/components/shared/Icon";
import Photo from "@/components/shared/Photo";
import Tilt from "@/components/motion/Tilt";
import RevealWords from "@/components/motion/RevealWords";
import { Stagger, StaggerItem } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { MiniBars, MiniCalendar, StackList, MorphLine } from "@/components/art/MiniViz";
import { capabilities } from "@/data/content";
import { cn } from "@/lib/utils";

const LINKS = {
  "Website Development": "/services/website-development",
  "Full Stack Development": "/services/web-application-development",
  "E-commerce Solutions": "/services/ecommerce-development",
  "Custom Web Applications": "/services/web-application-development",
  "Booking Systems": "/services/booking-systems",
  "Website Modernization": "/services/website-redesign",
};

// Tile layout & personality
const TILES = {
  "Website Development": { cls: "lg:col-span-4", tone: "bg-surface", visual: "photo:webDesignScreens", iconBg: "bg-accent" },
  "Full Stack Development": { cls: "lg:col-span-3", tone: "bg-ink-2 text-white", visual: "stack", dark: true, iconBg: "bg-violet" },
  "E-commerce Solutions": { cls: "lg:col-span-3", tone: "bg-peach", visual: "photo:shoppingBags", iconBg: "bg-coral" },
  "Custom Web Applications": { cls: "lg:col-span-4", tone: "bg-surface", visual: "bars", iconBg: "bg-violet" },
  "Booking Systems": { cls: "lg:col-span-4", tone: "bg-mist", visual: "calendar", iconBg: "bg-accent" },
  "Website Modernization": { cls: "lg:col-span-3", tone: "bg-brand text-white", visual: "morph", dark: true, iconBg: "bg-white/20" },
};

function Visual({ kind }) {
  if (kind === "bars") return <MiniBars />;
  if (kind === "calendar") return <MiniCalendar />;
  if (kind === "stack") return <StackList />;
  if (kind === "morph")
    return (
      <div>
        <MorphLine />
        <p className="mt-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/80">Old site → React / Next.js</p>
      </div>
    );
  if (kind?.startsWith("photo:"))
    return (
      <Photo
        name={kind.slice(6)}
        ratio="fill"
        sizes="(min-width: 1024px) 25vw, 100vw"
        className="!relative -mx-6 -mb-6 mt-2 h-32 sm:-mx-7 sm:-mb-7"
        imgClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
      />
    );
  return null;
}

export default function Capabilities() {
  return (
    <section className="section-y bg-lavender" aria-labelledby="capabilities-heading">
      <div className="container-x">
        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12" stagger={0.07}>
          {/* Statement tile */}
          <StaggerItem className="relative flex flex-col overflow-hidden rounded-[10px] bg-surface p-7 shadow-[0_30px_60px_-45px_rgba(135,87,255,0.6)] sm:col-span-2 sm:p-9 lg:col-span-5 lg:row-span-3">
            <Eyebrow index="01">Capabilities</Eyebrow>
            <RevealWords id="capabilities-heading" text="One developer, *the whole* stack." className="display-lg mt-6" />
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
              Design-minded front ends, dependable back ends and the integrations in between — handled by the same
              person from the first call to launch day.
            </p>
            <div className="relative mt-8 min-h-56 flex-1 overflow-hidden rounded-[6px]">
              <Photo name="developerDesk" ratio="fill" sizes="(min-width: 1024px) 38vw, 100vw" className="!absolute inset-0" />
              <svg aria-hidden="true" viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
                <defs>
                  <linearGradient id="cap-grad" x1="0" x2="1">
                    <stop offset="0" stopColor="#4563ff" />
                    <stop offset="1" stopColor="#ff776b" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 160 C80 120 140 190 220 120 S300 80 300 80"
                  stroke="url(#cap-grad)"
                  strokeWidth="2.5"
                  pathLength="1"
                  className="animate-draw [--len:1] [stroke-dasharray:1]"
                />
              </svg>
              <span className="absolute bottom-3 left-3 rounded-full bg-surface px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                Front end · Back end · APIs
              </span>
            </div>
          </StaggerItem>

          {capabilities.map((c) => {
            const t = TILES[c.title];
            return (
              <StaggerItem key={c.title} className={cn("min-w-0", t.cls)}>
                <Tilt className="h-full rounded-[10px]" max={6}>
                  <Link
                    href={LINKS[c.title]}
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-[10px] p-6 transition-shadow duration-500 hover:shadow-glow sm:p-7",
                      t.tone
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "grid size-9 place-items-center rounded-full text-white transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110",
                          t.iconBg
                        )}
                      >
                        <Icon name={c.icon} className="size-4" strokeWidth={1.8} />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 opacity-40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </div>
                    <h3 className="mt-6 text-[1.2rem] font-medium tracking-[-0.025em]">{c.title}</h3>
                    <p className={cn("mt-1.5 text-[0.9rem] leading-relaxed", t.dark ? "text-white/75" : "text-muted")}>{c.text}</p>
                    <div className="mt-auto pt-6">
                      <Visual kind={t.visual} />
                    </div>
                  </Link>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
