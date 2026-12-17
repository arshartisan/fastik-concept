/** Isometric projection. +x runs down-right, +y down-left, +z up. One unit is one pixel along an axis. */
export type V3 = [number, number, number];

export const ORIGIN = { x: 1090, y: 306 };
const C = Math.sqrt(3) / 2;
export const r1 = (v: number) => Math.round(v * 10) / 10;

/** A world offset as a screen offset. */
export const shift = (x: number, y: number, z = 0): [number, number] => [r1((x - y) * C), r1((x + y) / 2 - z)];
export const at = (x: number, y: number, z = 0): [number, number] => {
  const [a, b] = shift(x, y, z);
  return [r1(ORIGIN.x + a), r1(ORIGIN.y + b)];
};
export const poly = (...p: V3[]) => `M${p.map((v) => at(...v).join(" ")).join("L")}Z`;
/** Open line through the points, for edges that must be drawn once only. */
export const line = (...p: V3[]) => `M${p.map((v) => at(...v).join(" ")).join("L")}`;
export const move = (x: number, y: number, z = 0) => `translate(${shift(x, y, z).join(" ")})`;

/** Matrices that lay flat artwork on a plane, its top left corner at the given point. */
const on = (m: string) => (x: number, y: number, z: number) => `matrix(${m} ${at(x, y, z).join(" ")})`;
/** Facing +y (the left side of a box): right is +x, down is down. */
export const onLeft = on(".866 .5 0 1");
/** Facing +x (the right side): right is -y, down is down. */
export const onRight = on(".866 -.5 0 1");
/** Lying flat, reading along the film: right is -y, down is +x. */
export const onTop = on(".866 -.5 .866 .5");
