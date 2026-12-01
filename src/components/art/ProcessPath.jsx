"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion, useTransform } from "framer-motion";

/**
 * Serpentine SVG spine that runs down the centre of the process stages and
 * draws itself with scroll progress; a glowing head rides the leading edge.
 * Desktop only — on mobile the stacked layout doesn't need a connector.
 */
export default function ProcessPath({ children, segments = 6 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const headY = useTransform(p, (v) => `${v * 100}%`);

  const H = 1000;
  const step = H / segments;
  let d = "M60 0";
  for (let i = 0; i < segments; i++) {
    const y0 = i * step;
    const dir = i % 2 === 0 ? 1 : -1;
    d += ` C ${60 + 50 * dir} ${y0 + step * 0.3}, ${60 + 50 * dir} ${y0 + step * 0.7}, 60 ${y0 + step}`;
  }

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[120px] -translate-x-1/2 lg:block">
        <svg viewBox={`0 0 120 ${H}`} preserveAspectRatio="none" className="size-full" fill="none">
          <defs>
            <linearGradient id="pp-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4563ff" />
              <stop offset="0.5" stopColor="#8757ff" />
              <stop offset="1" stopColor="#ff776b" />
            </linearGradient>
          </defs>
          <path d={d} stroke="#191919" strokeOpacity="0.08" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
          <motion.path d={d} stroke="url(#pp-grad)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" style={{ pathLength: reduce ? 1 : p }} />
        </svg>
        {!reduce && (
          <motion.span
            className="absolute left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-glow ring-4 ring-white"
            style={{ top: headY }}
          />
        )}
      </div>
      {children}
    </div>
  );
}
