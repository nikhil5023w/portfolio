"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const COLORS = ["#4563ff", "#8757ff", "#ff776b", "#4563ff", "#8757ff"];
// Ring radius (% of the square) per group, inner → outer.
const RING_ORDER = ["Database", "Platforms & Integrations", "Tools & Deployment", "Backend", "Frontend"];
const RADII = [13, 22, 31, 39.5, 47];
// Angular offsets per ring, chosen by a small search so no two tags overlap.
const OFFSETS = [0, 100, 160, 50, 50];

/**
 * Interactive orbit diagram of the toolkit. Each skill group is a ring;
 * its technologies sit on that ring as tags. Hover / focus a group in the
 * legend to highlight its ring. No proficiency scores — just what I use.
 */
export default function SkillOrbit({ groups }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const ordered = RING_ORDER.map((name) => groups.find((g) => g.group === name)).filter(Boolean);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Legend */}
      <ul className="space-y-2 lg:col-span-4" onMouseLeave={() => setActive(null)}>
        {ordered
          .slice()
          .reverse()
          .map((g) => {
            const idx = ordered.indexOf(g);
            const on = active === idx;
            return (
              <li key={g.group}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onBlur={() => setActive(null)}
                  aria-pressed={on}
                  className={cn(
                    "w-full rounded-[12px] border p-4 text-left transition-all duration-300",
                    on ? "border-transparent bg-surface shadow-glow" : "border-line-strong/70 hover:bg-surface/70"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="size-2.5 rounded-full" style={{ background: COLORS[idx] }} />
                    <span className="font-medium">{g.group}</span>
                    <span className="ml-auto font-mono text-[0.7rem] text-muted">{g.items.length}</span>
                  </span>
                  <span className="mt-1 block pl-5 text-[0.88rem] text-ink-soft">{g.note}</span>
                </button>
              </li>
            );
          })}
      </ul>

      {/* Orbit */}
      <div className="relative mx-auto aspect-square w-full max-w-[36rem] lg:col-span-8" aria-label="Technologies grouped by area" role="img">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
          {RADII.map((r, i) => (
            <motion.circle
              key={r}
              cx="50"
              cy="50"
              r={r}
              stroke={active === i ? COLORS[i] : "#191919"}
              strokeOpacity={active === null ? 0.14 : active === i ? 0.9 : 0.06}
              strokeWidth={active === i ? 0.45 : 0.25}
              strokeDasharray={i % 2 ? "0.8 1.4" : "none"}
              initial={{ pathLength: reduce ? 1 : 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }}
            />
          ))}
        </svg>

        {/* Hub */}
        <motion.div
          className="absolute left-1/2 top-1/2 grid size-[18%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-center font-mono text-[0.6rem] uppercase leading-tight tracking-[0.12em] text-white shadow-glow sm:text-[0.68rem]"
          initial={{ scale: reduce ? 1 : 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
        >
          Your
          <br />
          product
        </motion.div>

        {/* Tags on rings */}
        {ordered.map((g, gi) =>
          g.items.map((item, ii) => {
            const offset = OFFSETS[gi];
            const angle = ((360 / g.items.length) * ii + offset - 90) * (Math.PI / 180);
            const r = RADII[gi];
            const left = 50 + r * Math.cos(angle);
            const top = 50 + r * Math.sin(angle);
            const dim = active !== null && active !== gi;
            return (
              <motion.span
                key={item}
                className="absolute"
                style={{ left: `${left}%`, top: `${top}%`, translate: "-50% -50%" }}
                initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.4 + gi * 0.12 + ii * 0.05 }}
              >
                <span
                  onMouseEnter={() => setActive(gi)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "block whitespace-nowrap rounded-full border bg-surface px-2.5 py-1 text-[0.68rem] font-medium shadow-sm transition-all duration-300 sm:text-[0.78rem]",
                    dim ? "opacity-30" : "opacity-100",
                    active === gi && "scale-110 shadow-glow"
                  )}
                  style={{ borderColor: active === gi ? COLORS[gi] : "#e7e4dd", color: active === gi ? COLORS[gi] : "#191919" }}
                >
                  {item}
                </span>
              </motion.span>
            );
          })
        )}
      </div>
    </div>
  );
}
