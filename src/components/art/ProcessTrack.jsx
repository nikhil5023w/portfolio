"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from "framer-motion";
import StageGlyph from "./StageGlyph";
import { cn } from "@/lib/utils";

const COLORS = ["#4563ff", "#8757ff", "#ff776b"];
// Marker x positions along a 1200-wide track (centres of 6 columns).
const XS = [100, 300, 500, 700, 900, 1100];
const PATH = "M0 60 C 60 60, 60 20, 100 20 S 240 100, 300 100 S 440 20, 500 20 S 640 100, 700 100 S 840 20, 900 20 S 1040 100, 1100 100 S 1180 60, 1200 60";
const YS = [20, 100, 20, 100, 20, 100];

/**
 * Scroll-driven horizontal process track. The curved path draws with scroll
 * progress, markers activate in sequence and each stage's glyph draws in.
 * On small screens it becomes a vertical list with its own progress line.
 */
export default function ProcessTrack({ steps }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 26, mass: 0.4 });
  const [active, setActive] = useState(reduce ? steps.length : 0);
  useMotionValueEvent(p, "change", (v) => {
    const n = XS.filter((x) => v * 1200 >= x - 20).length;
    setActive((prev) => (prev === n ? prev : n));
  });
  const on = (i) => reduce || i < active;

  return (
    <div ref={ref} className="relative">
      {/* Desktop track */}
      <div className="hidden lg:block">
        <svg viewBox="0 0 1200 120" className="h-auto w-full overflow-visible" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="track-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#4563ff" />
              <stop offset="0.5" stopColor="#8757ff" />
              <stop offset="1" stopColor="#ff776b" />
            </linearGradient>
          </defs>
          <path d={PATH} stroke="#191919" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="4 6" />
          <motion.path d={PATH} stroke="url(#track-grad)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: reduce ? 1 : p }} />
          {XS.map((x, i) => (
            <g key={x} transform={`translate(${x} ${YS[i]})`}>
              <motion.circle
                r="18"
                fill="#fff"
                stroke={COLORS[i % 3]}
                strokeWidth="2"
                animate={{ scale: on(i) ? 1 : 0.55 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              />
              <motion.circle r="18" fill={COLORS[i % 3]} animate={{ scale: on(i) ? 1 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} />
              <text y="4.5" textAnchor="middle" fontSize="12" fontFamily="var(--font-geist-mono), monospace" fill={on(i) ? "#fff" : "#6f6f6b"}>
                {steps[i].number}
              </text>
            </g>
          ))}
        </svg>
        <ol className="mt-6 grid grid-cols-6 gap-5">
          {steps.map((s, i) => (
            <motion.li
              key={s.number}
              animate={{ opacity: on(i) ? 1 : 0.35, y: on(i) ? 0 : 10 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <StageGlyph index={i} color={COLORS[i % 3]} className="h-12 w-auto text-ink/60" />
              <h3 className="mt-3 text-[1.02rem] font-medium leading-snug tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink-soft">{s.short}</p>
              <p className="mt-2.5 font-mono text-[0.62rem] uppercase tracking-[0.12em]" style={{ color: COLORS[i % 3] }}>
                → {s.deliverables[0]}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet list */}
      <ol className="relative space-y-8 lg:hidden">
        <span aria-hidden="true" className="absolute bottom-2 left-[1.1rem] top-2 w-px bg-line-strong" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-[1.1rem] top-2 w-[2px] origin-top bg-brand"
          style={{ scaleY: reduce ? 1 : p }}
        />
        {steps.map((s, i) => (
          <li key={s.number} className="relative grid grid-cols-[2.2rem_1fr] gap-x-4">
            <span
              className={cn("relative z-10 grid size-[2.2rem] place-items-center rounded-full font-mono text-[0.7rem] transition-colors duration-500", on(i) ? "text-white" : "bg-surface text-ink")}
              style={on(i) ? { background: COLORS[i % 3] } : undefined}
            >
              {s.number}
            </span>
            <div>
              <h3 className="text-[1.05rem] font-medium leading-snug tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-1 text-[0.9rem] leading-relaxed text-ink-soft">{s.short}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
