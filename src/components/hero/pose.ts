import { at, move, r1, type V3 } from "./iso";

/**
 * The whole line as a function of time, so every part stays in step and the
 * server can draw the first frame. Keys match the data-k attributes in the scene.
 */
export const BEAT = 4.4; // seconds per packed carton
export const START = BEAT * 3 + 2.5;
export const BAGS = 3;
export const CARTONS = 6;
export const DESIGNS = 3; // bag artworks in packaging-line.tsx
export const PITCH = { bag: 75, carton: 150 };
const FILM = 30; // units a second
const REST = 88; // height a bag sits at inside its carton

type Attrs = Record<string, string | number>;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mod = (a: number, n: number) => ((a % n) + n) % n;

// Where the gripper is through a beat: [phase, position].
const REACH: [number, V3][] = [
  [0, [0, 50, 178]],
  [0.32, [0, 95, 128]],
  [0.44, [0, 95, 71]],
  [0.5, [0, 95, 71]],
  [0.62, [0, 62, 168]],
  [0.72, [0, 0, 168]],
  [0.84, [0, 0, REST + 13]],
  [0.88, [0, 0, REST + 13]],
  [1, [0, 50, 178]],
];
function grip(p: number): V3 {
  const i = Math.max(1, REACH.findIndex(([t]) => t >= p));
  const [t0, a] = REACH[i - 1];
  const [t1, b] = REACH[i];
  const k = ease(clamp((p - t0) / (t1 - t0)));
  return [0, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

export const SHOULDER = at(0, -122, 104);
const LINK = 112;

// display, not opacity: a transparent group is still painted every frame.
const show = (on: boolean) => ({ display: on ? "inline" : "none" });

export function pose(t: number): Record<string, Attrs> {
  const out: Record<string, Attrs> = {};
  const beat = Math.floor(t / BEAT);
  const p = t / BEAT - beat;
  const step = ease(clamp(p / 0.3));
  const g = grip(p);

  for (let j = 0; j < BAGS; j++) {
    const held = j === BAGS - 1 && p >= 0.5;
    const y = held ? g[1] : 320 - PITCH.bag * (j + step);
    out[`bag${j}`] = { transform: move(0, y, held ? g[2] - 13 : 58), ...show(!(held && p >= 0.72)) };
    for (let d = 0; d < DESIGNS; d++) out[`bag${j}-${d}`] = show(mod(beat - j, DESIGNS) === d);
  }

  for (let m = 0; m < CARTONS; m++) {
    const x = -PITCH.carton + PITCH.carton * (m + step);
    const closed = x > 222;
    const filled = m > 0 || p >= 0.72;
    out[`carton${m}`] = { transform: move(x, 0, 56) };
    out[`carton${m}-open`] = show(!closed);
    out[`carton${m}-shut`] = show(closed);
    const z = m === 0 && p < 0.88 ? g[2] - 13 : REST;
    out[`carton${m}-bag`] = { transform: move(0, 0, z - 56), ...show(filled) };
    for (let d = 0; d < DESIGNS; d++) out[`carton${m}-bag-${d}`] = show(mod(beat - m - 2, DESIGNS) === d);
  }

  out.beltA = { transform: move(0, -PITCH.bag * step) };
  out.beltB = { transform: move(PITCH.carton * step, 0) };
  out.art = { transform: `translate(${r1((t * FILM) % 180)} 0)` };
  out.plate = { transform: `rotate(${r1(((t * FILM) / 14) * 57.3) % 360})` };
  out.roll = { transform: `rotate(${r1(((t * FILM) / 58) * 57.3) % 360})` };

  // Two-link arm, solved on screen with the elbow always up.
  const [gx, gy] = at(...g);
  const [wx, wy] = [gx, gy - 34];
  const [sx, sy] = SHOULDER;
  const dx = wx - sx, dy = wy - sy;
  const d = Math.min(Math.hypot(dx, dy), LINK * 2 - 1);
  const h = Math.sqrt(LINK * LINK - (d * d) / 4);
  const ex = r1(sx + dx / 2 + (dy / d) * h * (dx < 0 ? -1 : 1));
  const ey = r1(sy + dy / 2 - (Math.abs(dx) / d) * h);
  out.arm1 = { d: `M${sx} ${sy}L${ex} ${ey}` };
  out.arm2 = { d: `M${ex} ${ey}L${r1(wx)} ${r1(wy)}` };
  out.elbow = { transform: `translate(${ex} ${ey})` };
  out.hand = { transform: `translate(${gx} ${gy})` };

  // Cart: up the lane, wait, and back.
  const c = (t / 13) % 1;
  const travel = c < 0.38 ? ease(c / 0.38) : c < 0.5 ? 1 : c < 0.88 ? 1 - ease((c - 0.5) / 0.38) : 0;
  out.cart = { transform: move(0, -200 * travel) };
  out.beacon = show(t % 1.4 < 0.8);
  out.lampTape = show(p < 0.34);
  out.lampForm = show(p >= 0.34);
  [0, 1, 2, 3].forEach((i) => {
    const v = 10 + 22 * Math.abs(Math.sin(t * 0.8 + i * 1.3));
    out[`bar${i}`] = { y: r1(44 - v), height: r1(v) };
  });
  return out;
}
