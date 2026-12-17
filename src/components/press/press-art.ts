/**
 * One repeat of packaging artwork, separated into its four inks the way a flexo
 * plate set is: white base, amber, green, then black. Every separation is drawn
 * on the same 600 x 300 repeat so they register when stacked.
 */
export type InkId = "white" | "amber" | "green" | "black";

const COLORS: Record<InkId, string> = { white: "#f7f6f2", amber: "#f5a800", green: "#1c5a45", black: "#141412" };

const segments = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  const p = (r: number, t: number) => `${(150 + r * Math.cos(t)).toFixed(1)} ${(150 + r * Math.sin(t)).toFixed(1)}`;
  return `M${p(14, a)}L${p(66, a - 0.2)}Q${p(80, a)} ${p(66, a + 0.2)}Z`;
}).join("");

const SHAPES: Record<InkId, string> = {
  white: `<rect x="6" y="20" width="588" height="248" rx="3"/>`,
  amber: `<circle cx="150" cy="150" r="96"/><path d="M400 52a92 92 0 0 1 0 184z"/><path d="M520 268v-70a70 70 0 0 1 70 70z"/><circle cx="548" cy="66" r="22"/>`,
  green: `<path d="M238 44c66-8 100 34 92 104-62 4-98-38-92-104z"/><path d="M28 258c14-58 60-82 118-66-10 54-60 80-118 66z"/><path d="M506 190c-4-52 24-88 80-92 6 52-26 90-80 92z"/>`,
  black: `<path d="M400 52a92 92 0 0 0 0 184z"/><path d="M244 50c30 26 56 56 78 92M34 254c34-16 66-34 104-56M512 184c18-30 40-56 68-80" fill="none" stroke="#141412" stroke-width="3" stroke-linecap="round"/><path d="M252 206h6v44h-6zM262 206h3v44h-3zM269 206h8v44h-8zM281 206h3v44h-3zM288 206h5v44h-5zM297 206h9v44h-9zM310 206h3v44h-3z"/>`,
};
// Light citrus segments, knocked out of the amber plate so the white shows through.
const KNOCKOUT = `<path d="${segments}" fill="#f7f6f2"/>`;

const MARK_X: Record<InkId, number> = { white: 24, amber: 42, green: 60, black: 78 };

export function inkTile(id: InkId) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="600" height="300"><g fill="${COLORS[id]}">${SHAPES[id]}` +
    (id === "amber" ? KNOCKOUT : "") +
    // Colour-control patch and, on the key plate, a register cross.
    `<circle cx="${MARK_X[id]}" cy="284" r="5.5"/></g>` +
    (id === "white" ? `<path d="M300 277v14M293 284h14" stroke="#f7f6f2" stroke-width="1.5"/>` : "") +
    `</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const INK_HEX = COLORS;
