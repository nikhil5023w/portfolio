"use client";

import { motion } from "framer-motion";

const EASE = [0.65, 0, 0.35, 1];

/**
 * SVG path that draws itself when scrolled into view
 * (Motion animates stroke-dasharray/dashoffset via `pathLength`).
 */
export function DrawPath({ d, delay = 0, duration = 1.6, once = true, amount = 0.4, ...props }) {
  return (
    <motion.path
      d={d}
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once, amount }}
      transition={{ pathLength: { duration, ease: EASE, delay }, opacity: { duration: 0.2, delay } }}
      {...props}
    />
  );
}

/** Small shape that pops in after a path finishes (markers, nodes, dots). */
export function PopIn({ as = "circle", delay = 0, ...props }) {
  const Cmp = motion[as] || motion.circle;
  return (
    <Cmp
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 300, damping: 18, delay }}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      {...props}
    />
  );
}
