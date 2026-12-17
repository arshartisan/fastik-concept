"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scrolling for the page, including #anchor links. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    const sync = () => {
      lenis?.destroy();
      // autoToggle stops it while the menu drawer locks the page; nested scrollers keep their own scroll.
      lenis = query.matches ? undefined : new Lenis({ autoRaf: true, anchors: true, autoToggle: true, allowNestedScroll: true, lerp: 0.18 });
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);
  return null;
}
