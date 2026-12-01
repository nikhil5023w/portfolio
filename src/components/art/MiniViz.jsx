"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

/** Bars that grow in sequence when the tile enters view. */
export function MiniBars({ color = "#8757ff" }) {
  const h = [35, 60, 45, 80, 55, 92, 70];
  return (
    <div aria-hidden="true" className="flex h-14 items-end gap-1.5">
      {h.map((v, i) => (
        <motion.span
          key={i}
          className="w-3 origin-bottom rounded-t-[2px]"
          style={{ height: `${v}%`, background: i === h.length - 2 ? color : "rgba(25,25,25,0.14)" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
        />
      ))}
    </div>
  );
}

/** Calendar cells that pop in, with the booked day highlighted. */
export function MiniCalendar({ color = "#4563ff" }) {
  return (
    <div aria-hidden="true" className="grid w-max grid-cols-7 gap-1">
      {Array.from({ length: 21 }, (_, i) => (
        <motion.span
          key={i}
          className={cn("size-3.5 rounded-[3px]", i !== 10 && ([3, 4, 12, 17].includes(i) ? "bg-ink/10" : "border border-ink/15"))}
          style={i === 10 ? { background: color } : undefined}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 320, damping: 18, delay: i * 0.025 }}
        />
      ))}
    </div>
  );
}

/** Terminal-style stack list that types in line by line. */
export function StackList() {
  const lines = [
    ["client", "React · Next.js"],
    ["server", "Node · Express"],
    ["data", "MongoDB"],
    ["ship", "Vercel · Render"],
  ];
  return (
    <ul aria-hidden="true" className="space-y-1 font-mono text-[0.72rem] text-white/60">
      {lines.map(([k, v], i) => (
        <motion.li
          key={k}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
        >
          <span className="inline-block w-12 text-[#a9b7ff]">{k}</span>→ {v}
        </motion.li>
      ))}
    </ul>
  );
}

/** Old → new morph: a jagged line straightens into a clean curve on hover/view. */
export function MorphLine() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 40" className="h-10 w-full" fill="none">
      <motion.path
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ d: "M4 30 Q28 2 52 30 Q76 2 100 30 Q124 2 148 30 Q172 2 196 12" }}
        whileInView={{ d: "M4 30 Q28 30 52 24 Q76 18 100 16 Q124 14 148 16 Q172 18 196 12" }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
      />
    </svg>
  );
}
