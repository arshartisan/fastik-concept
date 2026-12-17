"use client";

import { useEffect, type RefObject } from "react";

function scrollParent(el: HTMLElement): HTMLElement | null {
  for (let node = el.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if ((overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight) return node;
  }
  return null;
}

/**
 * Reports how far an element has travelled through its scrollport, like a CSS
 * `view()` timeline with range `cover`: 0 when its top enters at the bottom, 1
 * when its bottom leaves at the top. Works inside nested scroll containers.
 * Only listens while the element is near the viewport; rAF-throttled.
 */
export function useViewProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let parent: HTMLElement | null = null;
    const update = () => {
      frame = 0;
      const port = parent ? parent.getBoundingClientRect() : { top: 0, height: window.innerHeight };
      const rect = el.getBoundingClientRect();
      const p = (port.top + port.height - rect.top) / (port.height + rect.height);
      onProgress(Math.min(Math.max(p, 0), 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        parent = scrollParent(el);
        // capture: true also catches scrolls of nested containers
        window.addEventListener("scroll", onScroll, { passive: true, capture: true });
        window.addEventListener("resize", onScroll);
        update();
      } else {
        window.removeEventListener("scroll", onScroll, { capture: true });
        window.removeEventListener("resize", onScroll);
      }
    });
    observer.observe(el);
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref, onProgress]);
}
