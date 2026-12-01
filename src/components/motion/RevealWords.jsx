"use client";

import { motion } from "framer-motion";
import { splitAccent, cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Word-by-word heading reveal on scroll (text-generate style: rise + un-blur).
 * Supports *accent* segments, rendered in the serif face with the brand gradient.
 * Words stay real text in the DOM, so the heading reads normally for SEO and AT.
 */
export default function RevealWords({
  text,
  as = "h2",
  className,
  accentClassName = "accent-serif text-gradient",
  stagger = 0.045,
  delay = 0,
  id,
  once = true,
}) {
  const Tag = motion[as] || motion.h2;
  const parts = splitAccent(text);
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {parts.map((part, pi) =>
        part.text.split(/(\s+)/).map((w, wi) => {
          if (/^\s+$/.test(w)) return w;
          if (!w) return null;
          return (
            <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className={cn("inline-block", part.accent && accentClassName)}
                variants={{
                  hidden: { y: "110%", opacity: 0, filter: "blur(6px)" },
                  show: { y: "0%", opacity: 1, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
                }}
              >
                {w}
              </motion.span>
            </span>
          );
        })
      )}
    </Tag>
  );
}
