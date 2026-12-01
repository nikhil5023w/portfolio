"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import ServiceIllustration from "@/components/art/ServiceIllustration";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

/** A row whose colour fill enters from the side the pointer came from (direction-aware hover). */
function DirRow({ item, active, onActivate }) {
  const [fill, setFill] = useState({ on: false, origin: "top" });
  const edge = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientY - r.top < r.height / 2 ? "top" : "bottom";
  };
  return (
    <Link
      href={`/services/${item.slug}`}
      onMouseEnter={(e) => {
        setFill({ on: true, origin: edge(e) });
        onActivate();
      }}
      onMouseLeave={(e) => setFill({ on: false, origin: edge(e) })}
      onFocus={onActivate}
      className="group relative flex items-center gap-4 overflow-hidden py-4 pl-6 pr-3 sm:py-5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-500 ease-out-expo"
        style={{ background: item.tint, transformOrigin: fill.origin, transform: `scaleY(${fill.on ? 1 : 0})` }}
      />
      <span className="relative font-mono text-xs transition-colors" style={{ color: active ? item.color : "#6f6f6b" }}>
        {item.number}
      </span>
      <span className="relative size-14 shrink-0 overflow-hidden rounded-[6px] bg-stone lg:hidden">
        <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
      </span>
      <span className="relative min-w-0 flex-1">
        <span
          className={cn(
            "block text-[1.25rem] font-medium leading-tight tracking-[-0.03em] transition-all duration-500 ease-out-expo sm:text-[1.5rem]",
            active ? "lg:translate-x-2 lg:text-ink" : "lg:text-ink/40"
          )}
        >
          {item.shortTitle}
        </span>
        <span className="mt-1 block text-[0.85rem] leading-snug text-muted lg:hidden">{item.summary}</span>
      </span>
      <span
        className="relative grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300"
        style={active ? { background: item.color, borderColor: item.color, color: "white" } : { borderColor: "#d4d0c6" }}
      >
        <ArrowUpRight aria-hidden="true" className={cn("size-4 transition-transform duration-500", active && "rotate-45")} />
      </span>
    </Link>
  );
}

/**
 * Interactive services index: direction-aware colour rows on the left, a featured
 * panel with an animated SVG illustration and photo on the right.
 */
export default function ServiceShowcase({ items }) {
  const [active, setActive] = useState(0);
  const s = items[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="relative lg:col-span-5">
        {/* rail with moving marker */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line-strong" />
        <ol>
          {items.map((item, i) => (
            <li key={item.slug} className="relative border-b border-line first:border-t">
              {active === i && (
                <motion.span
                  layoutId="svc-marker"
                  aria-hidden="true"
                  className="absolute -left-[3px] top-1/2 z-10 h-8 w-[7px] -translate-y-1/2 rounded-full"
                  style={{ background: item.color }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <DirRow item={item} active={active === i} onActivate={() => setActive(i)} />
            </li>
          ))}
        </ol>
      </div>

      {/* Featured panel (desktop) */}
      <motion.div
        className="relative hidden min-h-[32rem] overflow-hidden rounded-[14px] p-8 lg:col-span-7 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-8"
        animate={{ backgroundColor: s.tint }}
        transition={{ duration: 0.6 }}
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex flex-col"
          >
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em]" style={{ color: s.color }}>
              Service {s.number}
            </p>
            <h3 className="mt-3 text-[1.9rem] font-medium leading-[1.05] tracking-[-0.035em]">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{s.summary}</p>
            <ul className="mt-5 space-y-2">
              {s.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="flex gap-2 text-[0.88rem] leading-snug"
                >
                  <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" style={{ color: s.color }} />
                  {f}
                </motion.li>
              ))}
            </ul>
            <Link
              href={`/services/${s.slug}`}
              className="group mt-auto inline-flex items-center gap-3 pt-6 font-medium"
            >
              <span className="link-underline">Explore {s.shortTitle.toLowerCase()}</span>
              <span className="grid size-10 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-45" style={{ background: s.color }}>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="relative flex flex-col gap-4">
          <div className="rounded-[12px] bg-surface/70 p-3 text-ink/80">
            <ServiceIllustration slug={s.slug} color={s.color} playKey={s.slug} className="h-auto w-full" />
          </div>
          <div className="relative flex-1 overflow-hidden rounded-[10px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={s.slug}
                className="absolute inset-0"
                initial={{ clipPath: "circle(0% at 50% 100%)" }}
                animate={{ clipPath: "circle(150% at 50% 100%)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src={s.image} alt={s.alt} fill sizes="25vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
