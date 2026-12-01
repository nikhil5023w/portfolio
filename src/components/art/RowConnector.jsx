"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Curved dashed connector between alternating showcase rows.
 * Sweeps left→right (or mirrored) and draws on view with a travelling node.
 */
export default function RowConnector({ flip = false, from = "#4563ff", to = "#8757ff", className }) {
  const d = "M140 0 C 140 60, 1180 40, 1180 120";
  const id = `rc-${from.slice(1)}-${to.slice(1)}`;
  return (
    <div aria-hidden="true" className={cn("relative hidden h-24 lg:block", className)}>
      <svg viewBox="0 0 1320 120" preserveAspectRatio="none" className={cn("absolute inset-0 size-full overflow-visible", flip && "-scale-x-100")} fill="none">
        <defs>
          <linearGradient id={id} x1="0" x2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <motion.path
          d={d}
          stroke={`url(#${id})`}
          strokeWidth="1.5"
          strokeDasharray="5 7"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <motion.span
        className={cn("absolute bottom-0 size-3 translate-y-1/2 rounded-full ring-4 ring-white", flip ? "left-[10.6%]" : "right-[10.6%]")}
        style={{ background: to }}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16, delay: 1.2 }}
      />
    </div>
  );
}
