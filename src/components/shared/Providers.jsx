"use client";

import { MotionConfig } from "framer-motion";

/** Global motion settings: honour the OS "reduce motion" preference everywhere. */
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
