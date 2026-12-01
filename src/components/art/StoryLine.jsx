"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useMinWidth } from "@/components/motion/hooks";

/**
 * "Tracing beam" for the homepage: a thin gradient line in the left margin that
 * draws itself as you scroll, weaving gently and lighting a node at every
 * section marked with `data-story="Label"`. Desktop only (≥1400px) — on smaller
 * screens there's no margin to live in, so it simply isn't rendered.
 */
export default function StoryLine({ children }) {
  const wrap = useRef(null);
  const wide = useMinWidth(1400);
  const reduce = useReducedMotion();
  const [geo, setGeo] = useState({ h: 0, nodes: [] });
  const [activeCount, setActiveCount] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 60%", "end 70%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const draw = useTransform(smooth, (v) => (reduce ? 1 : v));
  // Only re-render when a node switches on/off, not on every scroll frame.
  useMotionValueEvent(smooth, "change", (v) => {
    const n = geo.nodes.filter((node) => v * geo.h >= node.y - 4).length;
    setActiveCount((prev) => (prev === n ? prev : n));
  });

  // Measure section positions (re-measure on resize / content changes).
  useEffect(() => {
    if (!wide || !wrap.current) return;
    const el = wrap.current;
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const h = el.offsetHeight;
      const nodes = [...el.querySelectorAll("[data-story]")].map((s) => ({
        y: s.getBoundingClientRect().top + window.scrollY - top + 70,
        label: s.dataset.story,
      }));
      setGeo({ h, nodes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [wide]);

  // Gentle S-curves between nodes.
  const W = 56;
  const pts = [{ y: 0 }, ...geo.nodes, { y: geo.h }];
  let d = `M ${W / 2} 0`;
  for (let i = 1; i < pts.length; i++) {
    const y0 = pts[i - 1].y;
    const y1 = pts[i].y;
    const dir = i % 2 === 0 ? -1 : 1;
    const mid = (y0 + y1) / 2;
    d += ` C ${W / 2 + 22 * dir} ${y0 + (mid - y0) * 0.6}, ${W / 2 - 22 * dir} ${y1 - (y1 - mid) * 0.6}, ${W / 2} ${y1}`;
  }

  return (
    <div ref={wrap} className="relative">
      {wide && geo.h > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 z-20 hidden min-[1400px]:block"
          style={{ left: "max(0.5rem, calc((100vw - 1320px) / 2 - 3.75rem))", width: W, height: geo.h }}
        >
          <svg width={W} height={geo.h} viewBox={`0 0 ${W} ${geo.h}`} fill="none" className="overflow-visible">
            <defs>
              <linearGradient id="story-grad" x1="0" y1="0" x2="0" y2={geo.h} gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#4563ff" />
                <stop offset="0.5" stopColor="#8757ff" />
                <stop offset="1" stopColor="#ff776b" />
              </linearGradient>
            </defs>
            <path d={d} stroke="#191919" strokeOpacity="0.08" strokeWidth="1.5" />
            <motion.path d={d} stroke="url(#story-grad)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: draw }} />
            {geo.nodes.map((n, i) => {
              const on = reduce || i < activeCount;
              return (
                <g key={n.label} transform={`translate(${W / 2} ${n.y})`}>
                  <motion.circle
                    r="10"
                    fill="#fafaf7"
                    stroke={on ? "url(#story-grad)" : "#d4d0c6"}
                    strokeWidth="1.5"
                    animate={{ scale: on ? 1 : 0.6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  />
                  <motion.circle r="4" fill={["#4563ff", "#8757ff", "#ff776b"][i % 3]} animate={{ scale: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} />
                  <motion.text
                    x="18"
                    y="4"
                    fontSize="10"
                    fontFamily="var(--font-geist-mono), monospace"
                    letterSpacing="1.5"
                    fill="#6f6f6b"
                    animate={{ opacity: on ? 1 : 0, x: on ? 18 : 10 }}
                    transition={{ duration: 0.5 }}
                    style={{ writingMode: "vertical-rl" }}
                  >
                    {n.label.toUpperCase()}
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
      {children}
    </div>
  );
}
