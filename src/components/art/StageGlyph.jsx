"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Six original line glyphs, one per development stage (index 0–5). */
const GLYPHS = [
  // 01 Discovery — speech bubble + magnifier
  ["M10 14 H44 V36 H24 L16 44 V36 H10 Z", "M52 40 a10 10 0 1 0 0.1 0", "M59 47 L68 56"],
  // 02 Planning — sitemap
  ["M32 8 H48 V20 H32 Z", "M40 20 V30 M16 30 H64 M16 30 V38 M40 30 V38 M64 30 V38", "M8 38 H24 V50 H8 Z M32 38 H48 V50 H32 Z M56 38 H72 V50 H56 Z"],
  // 03 Design — frame + pen nib
  ["M8 10 H52 V50 H8 Z", "M8 22 H52", "M58 54 L72 18 L76 22 L62 58 Z M58 54 L56 62 L62 58"],
  // 04 Development — code brackets
  ["M24 16 L10 32 L24 48", "M56 16 L70 32 L56 48", "M46 10 L34 54"],
  // 05 Testing — checklist
  ["M10 12 H50 V56 H10 Z", "M18 24 L22 28 L30 20 M36 24 H44", "M18 38 L22 42 L30 34 M36 38 H44", "M56 34 L64 42 L76 24"],
  // 06 Launch — arc + rocket dot
  ["M8 56 C 20 20, 52 10, 74 12", "M66 6 L74 12 L68 20", "M14 56 H70"],
];

export default function StageGlyph({ index, color = "#4563ff", className }) {
  const reduce = useReducedMotion();
  const paths = GLYPHS[index % GLYPHS.length];
  return (
    <svg aria-hidden="true" viewBox="0 0 80 64" fill="none" className={className}>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={i === paths.length - 1 ? color : "currentColor"}
          strokeWidth={i === paths.length - 1 ? 2.6 : 1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ pathLength: { duration: 0.9, delay: 0.15 + i * 0.15, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.1, delay: 0.15 + i * 0.15 } }}
        />
      ))}
    </svg>
  );
}
