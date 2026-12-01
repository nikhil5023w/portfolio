"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Subtle parallax: the child moves vertically by up to `distance` px
 * while its frame scrolls through the viewport. Uses transforms only.
 */
export default function Parallax({ children, distance = 60, className, innerClassName }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-distance, distance]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={{ y, top: -distance, bottom: -distance }}
        className={cn("absolute inset-x-0", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
