"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Scroll-triggered reveal. Animates once when ~15% visible.
 * Reduced-motion users get the content immediately (via MotionConfig in Providers).
 */
export default function Reveal({ children, delay = 0, y = 24, as = "div", className, ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Image reveal: a curtain wipes away and the image settles from a slight zoom. */
export function ImageReveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(12% 8% 12% 8%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.3, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered children — wrap items in <StaggerItem>. */
export function Stagger({ children, className, stagger = 0.08, as = "div", ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      {...rest}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = "div", ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      {...rest}
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
    >
      {children}
    </Tag>
  );
}
