"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Table of contents that tracks the section currently being read
 * (IntersectionObserver) and slides a gradient indicator to it.
 */
export default function TocSpy({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <ol className="relative space-y-2.5 border-l border-line text-[0.92rem]">
      {sections.map((s, i) => {
        const on = active === s.id;
        return (
          <li key={s.id} className="relative pl-4">
            {on && (
              <motion.span
                layoutId="toc-indicator"
                aria-hidden="true"
                className="absolute -left-px top-0 h-full w-[2px] bg-brand"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <a
              href={`#${s.id}`}
              aria-current={on ? "location" : undefined}
              className={cn("flex gap-3 leading-6 transition-colors", on ? "text-ink" : "text-muted hover:text-ink")}
            >
              <span className={cn("font-mono text-xs leading-6", on ? "text-violet" : "text-muted")}>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
