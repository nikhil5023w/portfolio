"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

/**
 * Route transitions.
 * - First load (and the server render): pure CSS fade-in, so content is never
 *   hidden waiting for JavaScript and LCP isn't delayed.
 * - Client navigations: a brand-gradient curtain wipes away while the new page's
 *   content rises in. ~0.7s, non-blocking (pointer-events: none).
 * Browser back/forward and scroll restoration are untouched.
 */
export default function RouteTransition({ children }) {
  const [isFirst] = useState(() => typeof window === "undefined" || !window.__nsNavigated);

  useEffect(() => {
    window.__nsNavigated = true;
  }, []);

  if (isFirst) return <div className="animate-page-in">{children}</div>;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] origin-top bg-brand"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.65, ease: EASE }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[89] origin-top bg-paper"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.65, ease: EASE, delay: 0.08 }}
      />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
      >
        {children}
      </motion.div>
    </>
  );
}
