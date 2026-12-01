"use client";

import { Children, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RowConnector from "@/components/art/RowConnector";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Client-side category filter. Rows are rendered on the server and passed in
 * as children (with matching `itemCategories` / `itemAccents`), so the filter only
 * toggles visibility — no project data or mockup code ships to the browser.
 * Rows alternate sides by *visible* position and are joined by drawn connectors.
 */
export default function ProjectFilter({ categories, itemCategories, itemAccents = [], children }) {
  const [active, setActive] = useState("All");
  const items = Children.toArray(children);
  const counts = Object.fromEntries(
    categories.map((c) => [c, c === "All" ? items.length : itemCategories.filter((x) => x === c).length])
  );
  const shown = items
    .map((child, i) => ({ child, i }))
    .filter(({ i }) => active === "All" || itemCategories[i] === active);
  const visible = shown.length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm transition-colors",
                active === c ? "text-white" : "text-ink-soft hover:bg-lavender hover:text-ink"
              )}
            >
              {active === c && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-brand"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.55 }}
                />
              )}
              <span className="relative">
                {c}{" "}
                <motion.span key={`${c}-${active}`} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 0.7 }} className="inline-block">
                  {counts[c]}
                </motion.span>
              </span>
            </button>
          ))}
        </div>
        <p className="eyebrow" aria-live="polite">
          Showing {visible} {visible === 1 ? "project" : "projects"}
        </p>
      </div>

      <motion.ul layout className="mt-12 space-y-16 lg:space-y-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map(({ child, i }, visibleIndex) => (
            <motion.li
              key={child.key ?? i}
              layout
              data-flip={visibleIndex % 2 === 1 ? "true" : "false"}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, x: visibleIndex % 2 ? 60 : -60, filter: "blur(8px)", transition: { duration: 0.4 } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {visibleIndex > 0 && (
                <RowConnector
                  flip={visibleIndex % 2 === 0}
                  from={itemAccents[shown[visibleIndex - 1].i]}
                  to={itemAccents[i]}
                  className="mb-6"
                />
              )}
              {child}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
