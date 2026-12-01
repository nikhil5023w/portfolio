"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.65, 0, 0.35, 1];

/**
 * Original line illustrations, one per service. Each draws itself
 * (pathLength) when it mounts or when `playKey` changes, using the service colour.
 * Decorative — always aria-hidden.
 */
const SHAPES = {
  // Browser window with layout blocks
  "website-development": [
    "M20 30 H220 V170 H20 Z",
    "M20 50 H220",
    "M32 40 h4 M42 40 h4 M52 40 h4",
    "M40 72 H130 M40 88 H110",
    "M40 112 H96 V150 H40 Z",
    "M110 112 H200 V150 H110 Z",
    "M150 66 H200 V96 H150 Z",
  ],
  // Bag + card + coins
  "ecommerce-development": [
    "M60 70 H150 L162 170 H48 Z",
    "M80 70 C80 40 130 40 130 70",
    "M150 110 H220 V158 H150 Z",
    "M150 124 H220",
    "M162 145 h22",
    "M190 52 a12 12 0 1 0 0.1 0",
  ],
  // Dashboard nodes & chart
  "web-application-development": [
    "M20 30 H220 V170 H20 Z",
    "M70 30 V170",
    "M30 50 H60 M30 66 H58 M30 82 H55",
    "M88 150 V120 M108 150 V100 M128 150 V112 M148 150 V84 M168 150 V96 M188 150 V70",
    "M88 60 C120 40 150 80 200 48",
  ],
  // Calendar with tick
  "booking-systems": [
    "M30 44 H210 V172 H30 Z",
    "M30 72 H210",
    "M70 30 V56 M170 30 V56",
    "M54 96 h16 M94 96 h16 M134 96 h16 M174 96 h16 M54 124 h16 M94 124 h16 M174 124 h16 M54 150 h16 M94 150 h16",
    "M126 132 L140 146 L168 112",
  ],
  // Old → new arrows
  "website-redesign": [
    "M20 50 H100 V150 H20 Z",
    "M32 70 H88 M32 86 H76 M32 102 H84",
    "M140 40 H226 V160 H140 Z",
    "M152 62 H214 M152 82 H200",
    "M152 104 H182 V146 H152 Z M190 104 H214 V146 H190 Z",
    "M104 100 C116 86 126 86 136 100 M128 92 L136 100 L128 108",
  ],
  // Gear + pulse line
  "maintenance-support": [
    "M80 100 a30 30 0 1 0 0.1 0",
    "M80 58 V70 M80 130 V142 M38 100 H50 M110 100 H122 M50 70 l8 8 M102 122 l8 8 M50 130 l8 -8 M102 78 l8 -8",
    "M80 100 a10 10 0 1 0 0.1 0",
    "M130 110 H150 L160 82 L174 140 L186 96 L194 110 H226",
  ],
};

export default function ServiceIllustration({ slug, color = "#4563ff", playKey, inView = false, className }) {
  const reduce = useReducedMotion();
  const paths = SHAPES[slug] || SHAPES["website-development"];
  // Either play on mount / key change, or when scrolled into view.
  const trigger = (target) =>
    inView ? { whileInView: target, viewport: { once: true, amount: 0.5 } } : { animate: target };
  return (
    <svg aria-hidden="true" viewBox="0 0 240 200" fill="none" className={className}>
      <motion.circle
        key={`c-${playKey}`}
        cx="200"
        cy="40"
        r="26"
        fill={color}
        initial={{ scale: reduce ? 1 : 0, opacity: 0.15 }}
        {...trigger({ scale: 1, opacity: 0.15 })}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
      {paths.map((d, i) => (
        <motion.path
          key={`${playKey}-${i}`}
          d={d}
          stroke={i === paths.length - 1 ? color : "currentColor"}
          strokeWidth={i === paths.length - 1 ? 3.6 : 2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
          {...trigger({ pathLength: 1, opacity: 1 })}
          transition={{ pathLength: { duration: 0.9, ease: EASE, delay: i * 0.12 }, opacity: { duration: 0.1, delay: i * 0.12 } }}
        />
      ))}
    </svg>
  );
}
