"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cx } from "@/utils/cx";
import { isLand } from "./land-mask";

/**
 * Dot-matrix globe from LENS Dot Globe Hero, tipped so North America faces the
 * viewer. Instead of spinning it turns toward whichever facility is active and
 * sways gently there. Dashed arcs link the plants.
 */
export type GlobePin = { label: string; lat: number; lon: number; /** Hang the label under the pin. */ below?: boolean };

const DEG = Math.PI / 180;
const VIEW_LAT = 36 * DEG;
/** Longitude facing the viewer between the plants, and how far it leans to the active one. */
const CENTER_LON = -99;
const LEAN = 0.45;
const BUCKETS = 8;
const AMBER = "245, 168, 0";

/** Flat [x, y, z, land] records for dots on latitude rings. */
function sample(step: number) {
  const out: number[] = [];
  const rings = Math.round(Math.PI / step);
  for (let r = 0; r < rings; r++) {
    const lat = -Math.PI / 2 + (r + 0.5) * (Math.PI / rings);
    if (lat < -VIEW_LAT - 0.35) continue;
    const n = Math.max(1, Math.round((2 * Math.PI * Math.cos(lat)) / step));
    for (let c = 0; c < n; c++) {
      const lon = -Math.PI + ((c + (r % 2) * 0.5) / n) * 2 * Math.PI;
      const land = isLand(lat / DEG, lon / DEG);
      if (!land && (r % 2 || c % 2)) continue;
      out.push(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon), land ? 1 : 0);
    }
  }
  return Float32Array.from(out);
}

type Vec3 = [number, number, number];
const toVec = (p: GlobePin): Vec3 => {
  const la = p.lat * DEG;
  const lo = p.lon * DEG;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

export function ReachGlobe({ pins, active, className }: { pins: GlobePin[]; active: number; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const activeRef = useRef(active);
  const kickRef = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    kickRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const dots = dotsRef.current;
    const dctx = dots?.getContext("2d");
    if (!canvas || !ctx || !dots || !dctx) return;
    const tint = (a: number) => `rgba(${AMBER}, ${a})`;
    const sinV = Math.sin(VIEW_LAT);
    const cosV = Math.cos(VIEW_LAT);
    const pinVecs = pins.map(toVec);
    const arcs = pinVecs.map((a, i) => {
      const b = pinVecs[(i + 1) % pinVecs.length];
      return Array.from({ length: 33 }, (_, k): Vec3 => {
        const t = k / 32;
        const p = a.map((v, j) => v + (b[j] - v) * t);
        const s = (1 + Math.sin(t * Math.PI) * 0.08) / Math.hypot(p[0], p[1], p[2]);
        return [p[0] * s, p[1] * s, p[2] * s];
      });
    });

    const targetRot = (now: number) => {
      const lon = CENTER_LON + (pins[activeRef.current].lon - CENTER_LON) * LEAN;
      return -lon * DEG + (reduce ? 0 : Math.sin(now / 4200) * 3 * DEG);
    };

    let W = 0;
    let H = 0;
    let rad = 0;
    let gx = 0;
    let gy = 0;
    let pts = new Float32Array(0);
    let rot = targetRot(0) + (reduce ? 0 : 0.6);
    let drawnRot = Infinity;
    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    let raf = 0;
    let last = 0;
    let seen = false;

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [ctx, dctx]) {
        c.canvas.width = Math.round(W * dpr);
        c.canvas.height = Math.round(H * dpr);
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      drawnRot = Infinity;
      rad = Math.min(W, H) * 0.46;
      gx = W / 2;
      gy = H / 2;
      pts = sample(Math.min(2.6 * DEG, Math.max(1.15 * DEG, 5.6 / Math.max(rad, 1))));
    };

    const project = (x0: number, y0: number, z0: number, ca: number, sa: number): Vec3 => {
      const x = x0 * ca + z0 * sa;
      const zr = z0 * ca - x0 * sa;
      return [gx + x * rad, gy - (y0 * cosV - zr * sinV) * rad, y0 * sinV + zr * cosV];
    };

    // Thousands of dots, but they creep: they keep their own canvas, redrawn only
    // once the globe has turned about a third of a pixel.
    const drawDots = () => {
      drawnRot = rot;
      dctx.clearRect(0, 0, W, H);
      dctx.fillStyle = "#151514";
      dctx.strokeStyle = "rgba(255,255,255,0.16)";
      dctx.lineWidth = 1;
      dctx.beginPath();
      dctx.arc(gx, gy, rad, 0, Math.PI * 2);
      dctx.fill();
      dctx.stroke();

      const ca = Math.cos(rot);
      const sa = Math.sin(rot);
      buckets.forEach((b) => { b.length = 0; });
      dctx.fillStyle = "rgba(255,255,255,0.16)";
      for (let i = 0; i < pts.length; i += 4) {
        const y0 = pts[i + 1];
        const zr = pts[i + 2] * ca - pts[i] * sa;
        const z = y0 * sinV + zr * cosV;
        if (z < 0.03) continue;
        const X = gx + (pts[i] * ca + pts[i + 2] * sa) * rad;
        const Y = gy - (y0 * cosV - zr * sinV) * rad;
        if (pts[i + 3]) buckets[Math.min(BUCKETS - 1, Math.floor(z * BUCKETS))].push(X, Y);
        else if (z > 0.2) dctx.fillRect(X, Y, 1, 1);
      }
      const dot = Math.max(1, rad / 235);
      buckets.forEach((b, k) => {
        const facing = (k + 0.5) / BUCKETS;
        const s = dot * (0.5 + 0.6 * facing);
        dctx.fillStyle = `rgba(236,236,230,${0.08 + 0.6 * facing})`;
        dctx.beginPath();
        for (let i = 0; i < b.length; i += 2) {
          dctx.moveTo(b[i] + s, b[i + 1]);
          dctx.arc(b[i], b[i + 1], s, 0, Math.PI * 2);
        }
        dctx.fill();
      });
    };

    const draw = (now: number) => {
      if (!rad) return;
      if (Math.abs(rot - drawnRot) * rad > 0.35) drawDots();
      ctx.clearRect(0, 0, W, H);
      const ca = Math.cos(rot);
      const sa = Math.sin(rot);

      ctx.strokeStyle = tint(0.85);
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 6]);
      ctx.lineDashOffset = reduce ? 0 : -now / 45;
      for (const arc of arcs) {
        ctx.beginPath();
        for (const p of arc) {
          const [X, Y] = project(p[0], p[1], p[2], ca, sa);
          ctx.lineTo(X, Y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      pinVecs.forEach((p, i) => {
        const [X, Y] = project(p[0], p[1], p[2], ca, sa);
        const on = i === activeRef.current;
        if (on) {
          const phase = reduce ? 0.4 : (now / 1800) % 1;
          ctx.strokeStyle = tint(1 - phase);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(X, Y, 8 + phase * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = on ? tint(1) : "#f7f6f2";
        ctx.beginPath();
        ctx.arc(X, Y, on ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        const el = labels.current[i];
        if (el) el.style.transform = `translate3d(${X.toFixed(1)}px, ${(Y + (pins[i].below ? 14 : -14)).toFixed(1)}px, 0) translate(-50%, ${pins[i].below ? 0 : -100}%)`;
      });
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(now - last, 64);
      last = now;
      const target = targetRot(now);
      rot = reduce ? target : rot + (target - rot) * (1 - Math.exp(-dt / 480));
      draw(now);
      if (seen && !reduce) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (raf || !seen) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    kickRef.current = kick;

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) kick();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [pins, reduce]);

  return (
    <div className={cx("relative", className)}>
      <canvas ref={dotsRef} aria-hidden className="absolute inset-0 size-full" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" role="img" aria-label={`Globe showing Fastik facilities in ${pins.map((p) => p.label).join(", ")}`} />
      {pins.map((p, i) => (
        <span
          key={p.label}
          ref={(el) => {
            labels.current[i] = el;
          }}
          aria-hidden
          className={cx(
            "pointer-events-none absolute top-0 left-0 rounded-full px-3 py-1 text-body-2-medium whitespace-nowrap transition-colors duration-300",
            i === active ? "bg-ink-amber text-ink-black" : "bg-background-primary-default text-text-primary",
          )}
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}
