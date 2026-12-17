"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pose, START } from "./pose";

/** Runs the hero scene: writes pose(t) onto its data-k nodes while it is on screen. */
export function SceneClock({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = new Map<string, Element[]>();
    el.querySelectorAll("[data-k]").forEach((n) => {
      const k = n.getAttribute("data-k")!;
      nodes.set(k, [...(nodes.get(k) ?? []), n]);
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const last = new Map<string, string>();
    let t = START;
    let prev = 0;
    let raf = 0;
    let seen = false;
    let pace = 16; // running average frame time, ms
    let frames = 0;

    const tick = (now: number) => {
      const dt = now - prev;
      t += Math.min(0.05, dt / 1000);
      // Too slow for this machine once settled: give up the double-size rendering.
      if (++frames > 60 && dt < 250) {
        pace += (dt - pace) * 0.03;
        if (pace > 24) el.setAttribute("data-lite", "");
      }
      prev = now;
      for (const [k, attrs] of Object.entries(pose(t))) {
        for (const [a, v] of Object.entries(attrs)) {
          const id = `${k}.${a}`;
          const s = String(v);
          if (last.get(id) === s) continue;
          last.set(id, s);
          nodes.get(k)?.forEach((n) => n.setAttribute(a, s));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!seen || still.matches) return;
      prev = performance.now();
      frames = 0;
      pace = 16;
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    still.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      still.removeEventListener("change", sync);
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
