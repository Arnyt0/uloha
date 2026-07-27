"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Subtle enter animation for whole page content */
export function PageMotion({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setReady(true);
      return;
    }
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className={`page-motion ${ready ? "page-motion-in" : ""}`}>
      {children}
    </div>
  );
}
