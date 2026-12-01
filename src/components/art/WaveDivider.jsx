"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Animated section separator: a filled wave in the next section's colour plus a
 * thin gradient line that draws across it when scrolled into view.
 */
export default function WaveDivider({ from = "#fafaf7", to = "#ffffff", flip = false, className }) {
  const wave = "M0 40 C 240 90, 480 0, 720 30 S 1200 80, 1440 20 V100 H0 Z";
  const line = "M0 40 C 240 90, 480 0, 720 30 S 1200 80, 1440 20";
  return (
    <div aria-hidden="true" className={cn("relative -my-px h-14 sm:h-20", className)} style={{ background: from }}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className={cn("absolute inset-0 size-full", flip && "-scale-x-100")}>
        <defs>
          <linearGradient id="wave-line" x1="0" x2="1">
            <stop offset="0" stopColor="#4563ff" />
            <stop offset="0.5" stopColor="#8757ff" />
            <stop offset="1" stopColor="#ff776b" />
          </linearGradient>
        </defs>
        <path d={wave} fill={to} />
        <motion.path
          d={line}
          fill="none"
          stroke="url(#wave-line)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </div>
  );
}
