"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Layered hero composition. Each layer drifts a different amount with the
 * pointer (depth effect). Layers are server-rendered and passed in as slots,
 * so no image or mockup code ships in this component.
 */
export default function HeroVisual({ photo, mockup, code, badge }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const back = { x: useTransform(sx, (v) => v * -10), y: useTransform(sy, (v) => v * -10) };
  const mid = { x: useTransform(sx, (v) => v * 16), y: useTransform(sy, (v) => v * 16) };
  const front = { x: useTransform(sx, (v) => v * 26), y: useTransform(sy, (v) => v * 26) };

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="relative h-full min-h-[25rem] sm:min-h-[32rem]">
      {/* Photo */}
      <motion.div style={back} className="absolute right-0 top-0 h-[78%] w-[82%]">
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
          className="relative h-full w-full overflow-hidden"
        >
          {photo}
        </motion.div>
      </motion.div>

      {/* Interface mockup */}
      <motion.div style={mid} className="absolute bottom-0 left-0 w-[86%] sm:w-[78%]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
        >
          {mockup}
        </motion.div>
      </motion.div>

      {/* Code card */}
      <motion.div style={front} className="absolute right-[-0.5rem] top-[50%] hidden w-[15.5rem] sm:block lg:right-[-1.5rem]">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.85 }}
        >
          {code}
        </motion.div>
      </motion.div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
        className="absolute left-[10%] top-[6%] sm:left-[12%]"
      >
        {badge}
      </motion.div>
    </div>
  );
}
