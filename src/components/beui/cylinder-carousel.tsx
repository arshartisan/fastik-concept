"use client";
// Adapted from beUI Cylinder Carousel (MIT), beui.dev/components/motion/cylinder-carousel
// Changes: convex only, controlled index, vertical scrolling is left to the page.

import { Children, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls, type MotionValue } from "motion/react";
import { cx } from "@/utils/cx";

// A soft spring that takes the release velocity, so a flick rolls on and eases back.
const GLIDE = { type: "spring", stiffness: 60, damping: 20, mass: 2, restDelta: 0.001, restSpeed: 0.005 } as const;
const FLICK_MOMENTUM = 0.3;

function Disc({ scroll, index, count, gap, edge, minScale, arc, half, size, children }: {
  scroll: MotionValue<number>;
  index: number;
  count: number;
  gap: number;
  /** Offset, in items, at which a disc sits on the stage edge. */
  edge: number;
  minScale: number;
  arc: number;
  half: number;
  size: number;
  children: ReactNode;
}) {
  // Nearest wrapped offset, so the discs loop.
  const offset = useTransform(scroll, (s) => {
    const o = index - s;
    return o - Math.round(o / count) * count;
  });
  const x = useTransform(offset, (o) => o * gap);
  const scale = useTransform(offset, (o) => 1 - (1 - minScale) * Math.min(Math.abs(o) / edge, 1.3));
  const y = useTransform(x, (px) => arc * ((px / half) ** 2));
  const rotate = useTransform(offset, (o) => o * 14);
  const visibility = useTransform(x, (px) => (Math.abs(px) > half + size ? "hidden" : "visible"));
  return (
    <motion.div className="absolute top-0 left-1/2" style={{ x, y, scale, rotate, visibility, width: size, height: size, marginLeft: -size / 2 }}>
      {children}
    </motion.div>
  );
}

export function CylinderCarousel({ children, index, onIndexChange, itemSize = 440, visibleItems = 3, minScale = 0.5, className, label }: {
  children: ReactNode;
  /** Item to centre. Any integer: it wraps, so counting past the end keeps rolling forward. */
  index: number;
  onIndexChange: (index: number) => void;
  itemSize?: number;
  visibleItems?: number;
  minScale?: number;
  className?: string;
  label: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const items = Children.toArray(children);
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);
  const scroll = useMotionValue(index);
  const glide = useRef<AnimationPlaybackControls | null>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const size = Math.min(itemSize, width * 0.74);
  const gap = Math.max(width / (visibleItems + 1), size * 0.86);
  const half = width / 2;
  const arc = size * (width < 768 ? 0.18 : 0.42);

  const roll = useCallback((to: number, velocity = 0) => {
    glide.current?.stop();
    if (reduce) scroll.set(to);
    else glide.current = animate(scroll, to, { ...GLIDE, velocity });
  }, [reduce, scroll]);

  useEffect(() => {
    roll(index, scroll.getVelocity());
    return () => glide.current?.stop();
  }, [index, roll, scroll]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    glide.current?.stop();
    drag.current = { x: e.clientX, from: scroll.get(), moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) scroll.set(d.from - dx / gap);
  };
  const end = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    let to: number;
    if (d.moved) to = Math.round(scroll.get() + Math.max(-1.5, Math.min(1.5, scroll.getVelocity() * FLICK_MOMENTUM)));
    else {
      // A plain press brings the disc under the pointer to the centre.
      const box = e.currentTarget.getBoundingClientRect();
      to = Math.round(scroll.get() + (e.type === "pointerup" ? (e.clientX - box.left - half) / gap : 0));
    }
    if (to === index) roll(to, d.moved ? scroll.getVelocity() : 0);
    else onIndexChange(to);
  };

  return (
    <div
      ref={stage}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        onIndexChange(index + (e.key === "ArrowRight" ? 1 : -1));
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      className={cx("relative w-full cursor-grab touch-pan-y overflow-x-clip outline-none select-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ink-amber focus-visible:ring-inset", className)}
      style={{ height: size * 1.12 }}
    >
      {items.map((item, i) => (
        <Disc key={i} scroll={scroll} index={i} count={items.length} gap={gap} edge={(visibleItems + 1) / 2} minScale={minScale} arc={arc} half={half} size={size}>
          {item}
        </Disc>
      ))}
    </div>
  );
}
