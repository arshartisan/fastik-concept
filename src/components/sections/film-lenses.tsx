import type { ReactNode } from "react";
import "./film-lenses.css";

/** Magnified views of the film, one per capability. 400 x 400, shown in a circle. */
const W = "#f7f6f2", A = "#f5a800", G = "#1c5a45", K = "#141412";

const halftone = (id: string, fill: string, angle: number, r: number) => (
  <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
    <circle cx="11" cy="11" r={r} fill={fill} />
  </pattern>
);

const print = (
  <>
    <defs>
      {halftone("fl-a", A, 15, 9.5)}
      {halftone("fl-g", G, 45, 8)}
      {halftone("fl-k", K, 75, 5)}
    </defs>
    <rect width="400" height="400" fill={W} />
    <g className="fl-reg" style={{ "--dx": "-46px", "--dy": "18px" } as React.CSSProperties}><circle cx="178" cy="206" r="132" fill="url(#fl-a)" /></g>
    <g className="fl-reg" style={{ "--dx": "40px", "--dy": "-30px" } as React.CSSProperties}><path d="M176 236C180 120 262 52 382 44C392 168 312 252 176 236Z" fill="url(#fl-g)" /></g>
    <g className="fl-reg" style={{ "--dx": "26px", "--dy": "42px" } as React.CSSProperties}><path d="M188 226C240 178 300 116 372 56" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" /><path d="M178 74A132 132 0 0 0 178 338Z" fill="url(#fl-k)" /></g>
    <path d="M200 356v28M186 370h28" stroke={K} strokeWidth="3" />
  </>
);

const holes = Array.from({ length: 25 }, (_, i) => [72 + (i % 5) * 64, 92 + Math.floor(i / 5) * 58] as const);
const vent = (
  <>
    <rect width="400" height="400" fill="#bfe0cf" />
    <path d="M-20 330L330 -20H400L-20 400ZM120 400L400 120V190L190 400Z" fill="#fff" opacity=".35" />
    {holes.map(([x, y], i) => (
      <g key={i} className="fl-hole" style={{ animationDelay: `${(i * 0.16 - 4).toFixed(2)}s` }}>
        <circle cx={x} cy={y} r="13" fill={A} opacity=".55" />
        <circle cx={x} cy={y} r="8" fill={G} />
      </g>
    ))}
    <g className="fl-laser-y"><g className="fl-laser-x">
      <path d="M72 92L52 -500H92Z" fill={A} opacity=".5" />
      <path d="M72 92V-500" stroke="#fff" strokeWidth="3" />
      <circle cx="72" cy="92" r="17" fill="#fff" opacity=".85" />
    </g></g>
  </>
);

const barrier = (
  <>
    <rect width="400" height="400" fill="#123c2e" />
    <path d="M0 262H400V400H0Z" fill="#69ad62" />
    <path d="M40 400C46 330 98 290 176 284C182 354 126 408 40 400ZM190 410C186 344 232 300 320 300C326 372 280 418 190 410Z" fill="#2f7d55" />
    <rect y="196" width="400" height="22" fill={W} />
    <rect y="218" width="400" height="26" fill={A} />
    <rect y="244" width="400" height="18" fill={W} />
    {[64, 128, 196, 262, 330].map((x, i) => (
      <g key={x} className="fl-bounce" style={{ animationDelay: `${i * -0.62}s`, "--x": `${i % 2 ? 26 : -26}px` } as React.CSSProperties}>
        {i % 2 ? <circle cx={x} cy="178" r="15" fill="#9fd3ea" /> : <><circle cx={x - 9} cy="178" r="13" fill={W} /><circle cx={x + 9} cy="178" r="13" fill={W} /></>}
      </g>
    ))}
  </>
);

const fibres = Array.from({ length: 46 }, (_, i) => {
  const x = (i * 97) % 420 - 20, y = 262 + ((i * 53) % 140), a = ((i * 37) % 50) - 25;
  return `M${x} ${y}q32 ${a} 70 ${a / 3}`;
}).join("");
const base = (
  <>
    <rect width="400" height="400" fill="#d9c7a2" />
    <g className="fl-travel">
      <path d={fibres} stroke="#a98d5b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={fibres} transform="translate(420)" stroke="#a98d5b" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
    <rect width="400" height="252" fill={K} />
    <path d="M0 252V232H196V252Z" fill={A} />
    <path d="M186 110H214C214 168 206 200 206 232A20 20 0 0 1 186 252H150C178 246 186 200 186 110Z" fill={A} />
    <path className="fl-flow" d="M200 112C200 180 194 240 150 242H0" stroke="#ffe3a0" strokeWidth="5" strokeDasharray="34 40" strokeLinecap="round" fill="none" />
    <path d="M110 0H290V58L222 112H178L110 58Z" fill="#b9bab6" />
    <path d="M110 0H150V58L190 112H178L110 58Z" fill="#fff" opacity=".5" />
  </>
);

const teeth = "l16 22l16 -22".repeat(13);
const seal = (
  <>
    <rect width="400" height="400" fill={A} />
    <path d="M0 184H400V200H0Z" fill={W} /><path d="M0 200H400V216H0Z" fill={G} />
    <path className="fl-heat" d="M0 200H400" stroke="#fff" strokeWidth="12" />
    <g className="fl-jaw-top"><path d={`M-8 -60V162${teeth}V-60Z`} fill={K} /><path d="M0 110H400" stroke="#4a4b48" strokeWidth="6" /></g>
    <g className="fl-jaw-bottom"><path d={`M-8 460V216${teeth}V460Z`} fill={K} /><path d="M0 290H400" stroke="#4a4b48" strokeWidth="6" /></g>
  </>
);

const VIEWS: Record<string, ReactNode> = { print, vent, barrier, base, seal };

export function FilmLens({ view }: { view: string }) {
  return (
    <div className="film-lens size-full overflow-hidden rounded-full" aria-hidden>
      <svg viewBox="0 0 400 400" className="size-full">{VIEWS[view]}</svg>
    </div>
  );
}
