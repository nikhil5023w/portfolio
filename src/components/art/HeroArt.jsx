"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.65, 0, 0.35, 1];

/* Blob outlines share the same command structure so Motion can morph between them. */
const BLOBS = [
  "M420 140 C520 90 660 120 700 230 C740 340 690 470 570 510 C450 550 320 500 280 390 C240 280 320 190 420 140 Z",
  "M440 120 C560 110 690 170 710 290 C730 410 640 500 520 520 C400 540 300 460 270 350 C240 240 320 130 440 120 Z",
  "M400 160 C500 70 680 100 720 220 C760 340 700 480 580 500 C460 520 300 520 260 400 C220 280 300 250 400 160 Z",
];

const CONNECTOR = "M120 520 C260 600 380 640 520 560 S760 330 900 380 S1120 560 1260 470";

/**
 * Hero artwork layer (decorative, aria-hidden).
 * - Morphing gradient blob behind the visual composition.
 * - Slowly rotating orbit rings.
 * - A gradient connector that draws from the headline into the interface,
 *   with dots travelling along it (SVG animateMotion).
 * - Small geometric marks that pop in.
 * Everything is static when the user prefers reduced motion.
 */
export default function HeroArt() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* colour wash */}
      <div className="absolute -right-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(135,87,255,0.16),transparent_65%)]" />
      <div className="absolute -left-40 bottom-0 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,119,107,0.12),transparent_65%)]" />

      <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="hero-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4563ff" />
            <stop offset="0.55" stopColor="#8757ff" />
            <stop offset="1" stopColor="#ff776b" />
          </linearGradient>
          <linearGradient id="hero-blob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e8eeff" />
            <stop offset="0.6" stopColor="#eee9ff" />
            <stop offset="1" stopColor="#fff0e8" />
          </linearGradient>
        </defs>

        {/* Morphing blob (positioned behind the right-hand composition) */}
        <g transform="translate(560 40)">
          <motion.path
            d={BLOBS[0]}
            fill="url(#hero-blob)"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, d: [BLOBS[0], BLOBS[1], BLOBS[2], BLOBS[0]] }}
            transition={{
              opacity: { duration: 1.2 },
              scale: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
              d: { duration: 16, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        </g>

        {/* Orbit rings */}
        <g className={reduce ? "" : "animate-spin-slow"} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <ellipse cx="1080" cy="330" rx="330" ry="250" stroke="#4563ff" strokeOpacity="0.18" strokeDasharray="2 10" />
          <circle cx="1410" cy="330" r="6" fill="#8757ff" />
          <circle cx="760" cy="300" r="4" fill="#ff776b" />
        </g>
        <ellipse cx="1080" cy="330" rx="400" ry="300" stroke="#191919" strokeOpacity="0.06" />

        {/* Connector curve — draws in, then dots travel along it */}
        <motion.path
          id="hero-connector"
          d={CONNECTOR}
          stroke="url(#hero-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: EASE, delay: 0.6 }}
        />
        {!reduce &&
          [0, 3.5].map((begin) => (
            <circle key={begin} r="5" fill="#fff" stroke="#8757ff" strokeWidth="2">
              <animateMotion dur="7s" begin={`${2.8 + begin}s`} repeatCount="indefinite" rotate="auto">
                <mpath href="#hero-connector" />
              </animateMotion>
            </circle>
          ))}

        {/* Geometric marks */}
        {[
          { x: 690, y: 130, d: "M-8 0 H8 M0 -8 V8", c: "#4563ff", delay: 1.1 },
          { x: 1360, y: 700, d: "M-8 0 H8 M0 -8 V8", c: "#ff776b", delay: 1.3 },
          { x: 760, y: 720, d: "M0 -10 L9 6 L-9 6 Z", c: "#8757ff", delay: 1.5 },
        ].map((m) => (
          <motion.path
            key={`${m.x}-${m.y}`}
            d={m.d}
            transform={`translate(${m.x} ${m.y})`}
            stroke={m.c}
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: m.delay }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}
      </svg>
    </div>
  );
}
