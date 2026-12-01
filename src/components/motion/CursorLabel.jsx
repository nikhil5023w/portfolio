"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useFinePointer } from "./hooks";
import { cn } from "@/lib/utils";

/**
 * Contextual cursor label for large interactive media (e.g. "View case").
 * Only on fine pointers; the native cursor is kept for accessibility.
 */
export default function CursorLabel({ children, label = "View", color = "#4563ff", className }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 400, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 400, damping: 30, mass: 0.4 });

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerMove={fine ? onMove : undefined}
    >
      {children}
      <AnimatePresence>
        {fine && hover && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 grid size-[5.5rem] place-items-center rounded-full text-center font-mono text-[0.62rem] uppercase leading-tight tracking-[0.12em] text-white shadow-glow"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%", background: color }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 22 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
