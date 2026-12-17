"use client";

import { useEffect, useId, useRef } from "react";
import { inkTile, type InkId } from "@/components/press/press-art";
import { WORDMARK } from "./wordmark";

const { width: W, height: H, d } = WORDMARK;
const R = H * 0.52;
// inkTile gives a CSS url("…"); SVG wants the bare data URI.
const href = (id: InkId) => inkTile(id).slice(5, -2);
const TILE = H * 1.02;

/**
 * The name across the whole page, unprinted until light lands on it. A spotlight
 * follows the pointer and shows the film artwork underneath; left alone, or on a
 * touch screen, it sweeps slowly by itself.
 */
export function SpotlightWordmark() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const lights = el.querySelectorAll<SVGCircleElement>("[data-light]");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: W * 0.3, y: H * 0.5, r: 1 };
    let target: { x: number; y: number } | null = null;
    let raf = 0;
    let skip = false;

    const paint = () => lights.forEach((l) => l.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) scale(${pos.r.toFixed(3)})`));
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      // The idle sweep is slow and soft: half the frames look the same.
      skip = !skip && !target;
      if (skip) return;
      const to = target ?? { x: W * (0.5 - 0.42 * Math.cos(t / 3200)), y: H * (0.5 + 0.12 * Math.sin(t / 1700)) };
      const ease = target ? 0.16 : 0.07;
      pos.x += (to.x - pos.x) * ease;
      pos.y += (to.y - pos.y) * ease;
      pos.r += ((target ? 1.12 : 1) - pos.r) * 0.08;
      paint();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = el.getBoundingClientRect();
      target = { x: ((e.clientX - box.left) / box.width) * W, y: ((e.clientY - box.top) / box.height) * H };
      if (still) {
        Object.assign(pos, target);
        paint();
      }
    };
    const leave = () => { target = null; };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(tick);
    });

    paint();
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id={`${id}f`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset=".62" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#f5a800" stopOpacity=".34" />
          <stop offset="1" stopColor="#f5a800" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <circle data-light r={R} fill={`url(#${id}f)`} />
        </mask>
        <clipPath id={`${id}c`}><path d={d} /></clipPath>
        <pattern id={`${id}p`} width={TILE * 2} height={TILE} patternUnits="userSpaceOnUse">
          <image href={href("green")} width={TILE * 2} height={TILE} />
          <image href={href("amber")} width={TILE * 2} height={TILE} />
          <image href={href("black")} width={TILE * 2} height={TILE} />
        </pattern>
      </defs>
      {/* Catches the pointer between the letters too */}
      <rect width={W} height={H} fill="transparent" />
      {/* Spill of light on the wall behind */}
      <circle data-light r={R * 1.5} fill={`url(#${id}g)`} pointerEvents="none" />
      <path d={d} fill="#262623" />
      <g clipPath={`url(#${id}c)`}>
        <g mask={`url(#${id}m)`}>
          <rect width={W} height={H} fill="#f7f6f2" />
          <rect width={W} height={H} fill={`url(#${id}p)`} />
        </g>
      </g>
      <path d={d} fill="none" stroke="#f7f6f2" strokeOpacity=".16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
