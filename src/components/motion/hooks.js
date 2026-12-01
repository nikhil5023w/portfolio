"use client";

import { useSyncExternalStore } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribe(query) {
  return (cb) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

/** True on devices with a precise, hover-capable pointer (mouse/trackpad). */
export function useFinePointer() {
  return useSyncExternalStore(
    subscribe(FINE_POINTER),
    () => window.matchMedia(FINE_POINTER).matches,
    () => false
  );
}

/** True when the viewport is at least `px` wide. */
export function useMinWidth(px) {
  const q = `(min-width: ${px}px)`;
  return useSyncExternalStore(subscribe(q), () => window.matchMedia(q).matches, () => false);
}
