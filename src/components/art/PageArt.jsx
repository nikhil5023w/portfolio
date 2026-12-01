"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.65, 0, 0.35, 1];

/**
 * Decorative hero artwork for inner pages — each page has its own motif,
 * drawn in with stroke animations on load. aria-hidden, pointer-events none.
 */
const ART = {
  // About — orbits around a centre point
  orbit: {
    paths: [
      "M600 260 m-200 0 a200 200 0 1 0 400 0 a200 200 0 1 0 -400 0",
      "M600 260 m-130 0 a130 130 0 1 0 260 0 a130 130 0 1 0 -260 0",
      "M380 120 C 460 60, 560 70, 640 140",
    ],
    dots: [[800, 260, "#4563ff"], [470, 160, "#8757ff"], [600, 390, "#ff776b"]],
  },
  // Services — layered waves
  waves: {
    paths: [
      "M300 120 C 420 40, 520 200, 640 120 S 860 60, 900 140",
      "M300 200 C 420 120, 520 280, 640 200 S 860 140, 900 220",
      "M300 280 C 420 200, 520 360, 640 280 S 860 220, 900 300",
    ],
    dots: [[640, 120, "#4563ff"], [640, 200, "#8757ff"], [640, 280, "#ff776b"]],
  },
  // Projects — connected nodes
  nodes: {
    paths: ["M360 300 L480 160 L640 240 L780 100 L880 220", "M480 160 L520 340 L700 360 L780 100"],
    dots: [[360, 300, "#4563ff"], [480, 160, "#8757ff"], [640, 240, "#ff776b"], [780, 100, "#4563ff"], [880, 220, "#8757ff"], [520, 340, "#ff776b"], [700, 360, "#4563ff"]],
  },
  // Process — stepped path
  steps: {
    paths: ["M300 360 H420 V280 H540 V200 H660 V120 H780 V60 H900"],
    dots: [[420, 280, "#4563ff"], [540, 200, "#8757ff"], [660, 120, "#ff776b"], [780, 60, "#4563ff"]],
  },
  // Blog — editorial lines & quote mark
  lines: {
    paths: ["M420 120 H880", "M420 170 H820", "M420 220 H860", "M420 270 H760", "M340 110 C 320 140, 330 170, 360 170 M380 110 C 360 140, 370 170, 400 170"],
    dots: [[880, 120, "#4563ff"], [820, 170, "#8757ff"], [760, 270, "#ff776b"]],
  },
  // Contact — paper-plane flight path
  plane: {
    paths: ["M300 360 C 420 360, 460 200, 600 230 S 760 330, 840 150", "M840 150 L900 120 L870 190 Z M840 150 L870 190"],
    dots: [[300, 360, "#4563ff"], [600, 230, "#8757ff"]],
  },
  // Legal — calm grid
  grid: {
    paths: ["M400 80 V380 M520 80 V380 M640 80 V380 M760 80 V380", "M340 140 H880 M340 260 H880"],
    dots: [[520, 140, "#4563ff"], [760, 260, "#8757ff"]],
  },
};

export default function PageArt({ variant = "orbit" }) {
  const reduce = useReducedMotion();
  const art = ART[variant] || ART.orbit;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 440"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 top-20 hidden h-[calc(100%-5rem)] w-full lg:block"
      fill="none"
    >
      <defs>
        <linearGradient id={`pa-${variant}`} x1="0" x2="1">
          <stop offset="0" stopColor="#4563ff" />
          <stop offset="0.5" stopColor="#8757ff" />
          <stop offset="1" stopColor="#ff776b" />
        </linearGradient>
      </defs>
      {art.paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={i === 0 ? `url(#pa-${variant})` : "#191919"}
          strokeOpacity={i === 0 ? 0.55 : 0.12}
          strokeWidth={i === 0 ? 1.6 : 1}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.3 + i * 0.25 }}
        />
      ))}
      {art.dots.map(([cx, cy, c], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="5"
          fill={c}
          initial={{ scale: reduce ? 1 : 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 1 + i * 0.12 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
    </svg>
  );
}
