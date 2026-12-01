"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Vertical timeline whose accent line draws itself as you scroll.
 * Steps reveal individually. `detailed` adds full copy + deliverables (Process page).
 */
export default function ProcessTimeline({ steps, detailed = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-line-strong sm:left-[1.4rem]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-0 left-[1.15rem] top-0 w-px origin-top bg-accent sm:left-[1.4rem]"
      />
      {steps.map((step) => (
        <motion.li
          key={step.number}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid grid-cols-[2.3rem_1fr] gap-x-5 pb-14 last:pb-0 sm:grid-cols-[2.8rem_1fr] sm:gap-x-8"
          id={detailed ? `step-${step.number}` : undefined}
        >
          <span className="relative z-10 grid size-[2.3rem] place-items-center rounded-full border border-line-strong bg-paper font-mono text-[0.72rem] text-ink sm:size-[2.8rem]">
            {step.number}
          </span>
          <div className={detailed ? "grid gap-6 lg:grid-cols-[1fr_16rem] lg:gap-12" : "grid gap-3 md:grid-cols-[1fr_1.2fr] md:gap-10"}>
            <h3 className="pt-1 text-2xl font-medium tracking-[-0.03em] sm:text-[1.9rem]">{step.title}</h3>
            {detailed ? (
              <>
                <p className="leading-relaxed text-ink-soft lg:col-start-1">{step.text}</p>
                <ul className="space-y-2 border-l border-line pl-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                  <li className="eyebrow mb-3">Deliverables</li>
                  {step.deliverables.map((d) => (
                    <li key={d} className="text-[0.95rem] text-ink-soft">
                      {d}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="pt-1.5 leading-relaxed text-muted">{step.short}</p>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
