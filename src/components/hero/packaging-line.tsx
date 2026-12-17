import type { ReactNode } from "react";
import { inkTile, type InkId } from "@/components/press/press-art";
import { at, line, onLeft, onRight, onTop, poly, type V3 } from "./iso";
import { BAGS, CARTONS, pose, SHOULDER, START } from "./pose";
import { SceneClock } from "./scene-clock";

const INK = "#1f1f1c";
const AMBER = "#f5a800";
const SUN = "#ffd257";
const GREEN = "#1c5a45";
const MINT = "#69ad62";
const BELT = "#c3d1c8";
const SHADE = "#dfe6e0";
const W = "#fff";

const FIRST = pose(START);
/** Ties a node to the clock and gives it its first-frame attributes. */
const k = (key: string) => ({ "data-k": key, ...FIRST[key] });

/**
 * Box from its two far corners. Faces: t = top, l = left (+y), r = right (+x).
 * Fills carry no stroke: faces share edges, and an edge stroked twice loses its
 * antialiasing and looks jagged. One path draws each edge once.
 */
function Box({ a, b, t = W, l = W, r = W }: { a: V3; b: V3; t?: string; l?: string; r?: string }) {
  const [x0, y0, z0] = a;
  const [x1, y1, z1] = b;
  const near: V3 = [x1, y1, z1];
  return (
    <>
      <g stroke="none">
        <path d={poly([x0, y1, z0], [x1, y1, z0], near, [x0, y1, z1])} fill={l} />
        <path d={poly([x1, y0, z0], [x1, y1, z0], near, [x1, y0, z1])} fill={r} />
        <path d={poly([x0, y0, z1], [x1, y0, z1], near, [x0, y1, z1])} fill={t} />
      </g>
      <path
        d={
          poly([x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y1, z1]) +
          line([x0, y1, z1], near, [x1, y0, z1]) +
          line(near, [x1, y1, z0])
        }
      />
    </>
  );
}

/** Tape over the top of a carton and down its right side. */
function Tape({ x0, x1, y, z, w, drop, fill }: { x0: number; x1: number; y: number; z: number; w: number; drop: number; fill: string }) {
  const [a, b] = [y - w / 2, y + w / 2];
  return (
    <>
      <path d={poly([x0, a, z], [x1, a, z], [x1, a, z - drop], [x1, b, z - drop], [x1, b, z], [x0, b, z])} fill={fill} stroke="none" />
      <path d={line([x0, a, z], [x1, a, z], [x1, a, z - drop], [x1, b, z - drop], [x1, b, z], [x0, b, z])} />
    </>
  );
}

/** Cylinder lying across the line (axis x). Its near end carries `children`, drawn around 0,0. */
function Roll({ y, z, r, x0, x1, body = W, cap = W, children }: { y: number; z: number; r: number; x0: number; x1: number; body?: string; cap?: string; children?: ReactNode }) {
  const s = r * Math.SQRT1_2;
  const edge = (x: number, sign: 1 | -1): V3 => [x, y - sign * s, z + sign * s];
  return (
    <>
      <circle r={r} transform={onRight(x0, y, z)} fill={body} />
      <path d={poly(edge(x0, 1), edge(x1, 1), edge(x1, -1), edge(x0, -1))} fill={body} stroke="none" />
      <path d={`M${at(...edge(x0, 1))}L${at(...edge(x1, 1))}M${at(...edge(x0, -1))}L${at(...edge(x1, -1))}`} />
      <g transform={onRight(x1, y, z)}>
        <circle r={r} fill={cap} />
        {children}
      </g>
    </>
  );
}

/** Upright cylinder, for finished rolls on the floor. */
function Drum({ x, y, z, r, h, band, core = AMBER }: { x: number; y: number; z: number; r: number; h: number; band?: string; core?: string }) {
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  const [cx, b] = at(x, y, z);
  const t = b - h;
  const wrap = (y0: number, y1: number) => `M${cx - rx} ${y0}V${y1}A${rx} ${ry} 0 0 0 ${cx + rx} ${y1}V${y0}A${rx} ${ry} 0 0 1 ${cx - rx} ${y0}Z`;
  return (
    <>
      <path d={wrap(t, b)} fill={W} stroke="none" />
      {band ? <path d={wrap(t + h * 0.3, t + h * 0.7)} fill={band} stroke="none" /> : null}
      {band ? <path d={[0.3, 0.7].map((v) => `M${cx - rx} ${t + h * v}A${rx} ${ry} 0 0 0 ${cx + rx} ${t + h * v}`).join("")} /> : null}
      <path d={`M${cx - rx} ${t}V${b}A${rx} ${ry} 0 0 0 ${cx + rx} ${b}V${t}`} />
      <ellipse cx={cx} cy={t} rx={rx} ry={ry} fill={W} />
      <ellipse cx={cx} cy={t} rx={rx * 0.72} ry={ry * 0.72} fill="none" />
      <ellipse cx={cx} cy={t} rx={rx * 0.42} ry={ry * 0.42} fill={core} />
      <ellipse cx={cx} cy={t} rx={rx * 0.25} ry={ry * 0.25} fill={INK} />
    </>
  );
}

/* ---------- Bags ---------- */

const POUCH = "M-32 -22H32L30 -19C33 -8 33 8 30 19L32 22H-32L-30 19C-33 8 -33 -8 -30 -19Z";
const LEAF = "M0 0C1 -9 8 -15 19 -16C20 -6 12 2 0 0Z";
const BAG_ART = [
  <g key="citrus" stroke="none">
    <path d="M-32 6C-12 -6 10 16 33 2V22H-32Z" fill={GREEN} />
    <circle cx="2" cy="-3" r="13" fill={AMBER} />
    <circle cx="2" cy="-3" r="9" fill={W} />
    <path d="M2 -12V6M-7 -3H11M-4.400 -9.400L8.400 3.400M8.400 -9.400L-4.400 3.400" stroke={AMBER} strokeWidth="2.4" />
  </g>,
  <g key="leaf" stroke="none">
    <path d="M-34 -24H34V24H-34Z" fill={AMBER} />
    <path d="M-34 24L34 -10V24Z" fill={INK} />
    <path d={LEAF} transform="translate(-11 7) scale(1.25)" fill={W} />
  </g>,
  <g key="disc" stroke="none">
    <path d="M-34 -24H34V24H-34Z" fill={GREEN} />
    <path d="M0 -13a13 13 0 0 1 0 26z" fill={AMBER} />
    <path d="M0 -13a13 13 0 0 0 0 26z" fill={W} />
  </g>,
];

/** A filled pouch lying on the line, centred on the world origin. `id` ties its design to the clock. */
function Bag({ id }: { id: string }) {
  const flat = onTop(0, 0, 0);
  const lift = onTop(0, 0, 11);
  return (
    <>
      <path d={POUCH} transform={flat} fill={SHADE} />
      <path d={POUCH} transform={onTop(0, 0, 5)} fill={SHADE} />
      <g transform={lift}>
        <path d={POUCH} fill={W} />
        {BAG_ART.map((art, d) => (
          <g key={d} clipPath="url(#hl-pouch)" {...k(`${id}-${d}`)}>{art}</g>
        ))}
        <path d={POUCH} fill="none" />
        <path d="M-27 -21V21M27 -21V21" />
      </g>
    </>
  );
}

/* ---------- Cartons ---------- */

const cx = 43, cy = 37, ch = 52;
const L = { a: [-cx, -cy], b: [cx, -cy], c: [cx, cy], d: [-cx, cy] } as const;

function Carton({ id }: { id: number }) {
  return (
    <g {...k(`carton${id}`)}>
      {/* Far walls, then what is inside, then the near walls */}
      <g {...k(`carton${id}-open`)}>
        <path d={poly([...L.a, ch], [...L.d, ch], [-cx - 20, cy, ch + 15], [-cx - 20, -cy, ch + 15])} fill={W} />
        <path d={poly([...L.a, ch], [...L.b, ch], [cx, -cy - 20, ch + 15], [-cx, -cy - 20, ch + 15])} fill={W} />
        <g stroke="none">
          <path d={poly([...L.a, 0], [...L.b, 0], [...L.c, 0], [...L.d, 0])} fill="#d89300" />
          <path d={poly([...L.a, 0], [...L.d, 0], [...L.d, ch], [...L.a, ch])} fill={AMBER} />
          <path d={poly([...L.a, 0], [...L.b, 0], [...L.b, ch], [...L.a, ch])} fill={SUN} />
        </g>
        <path d={line([...L.d, 0], [...L.a, 0], [...L.b, 0]) + line([...L.a, 0], [...L.a, ch]) + line([...L.d, ch], [...L.a, ch], [...L.b, ch])} />
        <g {...k(`carton${id}-bag`)}><Bag id={`carton${id}-bag`} /></g>
      </g>
      <g stroke="none">
        <path d={poly([...L.d, 0], [...L.c, 0], [...L.c, ch], [...L.d, ch])} fill={SHADE} />
        <path d={poly([...L.b, 0], [...L.c, 0], [...L.c, ch], [...L.b, ch])} fill={W} />
      </g>
      <path d={line([...L.d, ch], [...L.d, 0], [...L.c, 0], [...L.b, 0], [...L.b, ch]) + line([...L.c, 0], [...L.c, ch])} />
      <path d="M8 12H30V28H8ZM12 17H26M12 21H20" transform={onLeft(-cx, cy, ch)} fill={W} />
      <g {...k(`carton${id}-open`)}>
        <path d={poly([...L.b, ch], [...L.c, ch], [cx + 20, cy, ch - 6], [cx + 20, -cy, ch - 6])} fill={W} />
        <path d={poly([...L.d, ch], [...L.c, ch], [cx, cy + 18, ch - 6], [-cx, cy + 18, ch - 6])} fill={W} />
      </g>
      <g {...k(`carton${id}-shut`)}>
        <path d={poly([...L.a, ch], [...L.b, ch], [...L.c, ch], [...L.d, ch])} fill={W} />
        <Tape x0={-cx} x1={cx} y={0} z={ch} w={14} drop={16} fill={AMBER} />
      </g>
    </g>
  );
}

/** A taped carton standing still. */
function StackedCarton({ x, y, z, tape = AMBER }: { x: number; y: number; z: number; tape?: string }) {
  const [w, d, h] = [70, 60, 46];
  return (
    <>
      <Box a={[x, y, z]} b={[x + w, y + d, z + h]} l={SHADE} />
      <Tape x0={x} x1={x + w} y={y + 30} z={z + h} w={12} drop={14} fill={tape} />
      <path d="M8 11H28V26H8ZM12 16H24M12 20H19" transform={onLeft(x, y + d, z + h)} fill={W} />
    </>
  );
}

/* ---------- Machines ---------- */

const CYLINDERS: { ink: InkId; hex: string; y: number }[] = [
  { ink: "black", hex: "#3a3a37", y: 404 },
  { ink: "green", hex: GREEN, y: 452 },
  { ink: "amber", hex: AMBER, y: 500 },
  { ink: "white", hex: W, y: 548 },
];
const WEB = { z: 96, half: 45, from: 576, to: 332 };

function Press() {
  const film = onTop(-WEB.half, WEB.from, WEB.z);
  return (
    <>
      {/* Film running flat under the cylinders, gaining an ink at each */}
      <g transform={film}>
        <path d={`M0 0H${WEB.from - WEB.to}V${WEB.half * 2}H0Z`} fill="#eaf3f2" />
        {[...CYLINDERS].reverse().map((c) => (
          <g key={c.ink} clipPath={`url(#hl-${c.ink})`}>
            <g {...k("art")} stroke="none">
              {[-180, 0, 180].map((x) => (
                <image key={x} href={inkTile(c.ink).slice(5, -2)} x={x} width="180" height="90" />
              ))}
            </g>
          </g>
        ))}
        <path d={`M0 0H${WEB.from - WEB.to}V${WEB.half * 2}H0Z`} fill="none" />
      </g>
      {CYLINDERS.map((c) => (
        <g key={c.ink}>
          <Box a={[-62, c.y - 9, 56]} b={[-52, c.y + 9, 118]} />
          <Roll y={c.y} z={WEB.z + 15} r={14} x0={-50} x1={50} body={c.hex} cap={W} />
          <Box a={[52, c.y - 9, 56]} b={[62, c.y + 9, 124]} r={W} l={SHADE} />
          <g transform={onRight(62, c.y, WEB.z + 15)}>
            <circle r="7" fill={c.hex} />
            <path {...k("plate")} d="M-7 0H7M0 -7V7" stroke={c.ink === "white" || c.ink === "amber" ? INK : W} />
          </g>
        </g>
      ))}
    </>
  );
}

function ParentRoll() {
  return (
    <>
      {/* Film paying off the top of the roll */}
      <path d={poly([-45, 628, 160], [45, 628, 160], [45, WEB.from, WEB.z], [-45, WEB.from, WEB.z])} fill="#eaf3f2" />
      <Box a={[-64, 634, 56]} b={[-54, 666, 112]} />
      <Roll y={650} z={106} r={59} x0={-45} x1={45} cap={W}>
        {[50, 42, 34].map((r) => <circle key={r} r={r} fill="none" />)}
        <g {...k("roll")}>
          <path d="M-54 8A55 55 0 0 1 -38 -39M46 6A46 46 0 0 1 22 41" fill="none" />
          <circle r="25" fill={AMBER} />
          <circle r="17" fill={W} />
          <path d="M0 0V-17M0 0L14.700 8.500M0 0L-14.700 8.500" strokeWidth="4" />
        </g>
        <circle r="5" fill={INK} />
      </Roll>
      <path d={poly([62, 640, 56], [62, 660, 56], [62, 654, 112], [62, 646, 112])} fill={GREEN} />
      <circle r="6" transform={onRight(62, 650, 106)} fill={W} />
    </>
  );
}

/** Forms and seals the pouches: printed film in at the near end, bags out at the far one. */
function Former() {
  const [y0, y1, top] = [222, 335, 150];
  return (
    <>
      <Box a={[-66, y0, 0]} b={[66, y1, top]} />
      <g transform={onLeft(-66, y1, top)}>
        <path d="M14 30H118V94H14Z" fill={INK} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${18 + i * 19.400} 34h18v${i % 2 ? 24 : 21}h-18z`} fill={AMBER} />)}
        <path d="M21 54H111V58H21Z" fill="#eaf3f2" />
        <circle cx="22" cy="15" r="6" fill={W} />
        <circle cx="22" cy="15" r="4" fill={MINT} stroke="none" {...k("lampForm")} />
        <path d="M84 12H112M84 17H112" />
      </g>
      <g transform={onRight(66, y1, top)}>
        <path d="M0 108H113V150H0Z" fill={GREEN} stroke="none" /><path d="M0 108H113" />
        <text x="11" y="136" fill={W} stroke="none" fontSize="21" fontWeight="700" letterSpacing="-0.4">FASTIK</text>
        <rect x="12" y="20" width="50" height="60" rx="6" fill={BELT} />
        <path d="M20 70L50 34M31 72L56 42" stroke={W} strokeWidth="4" />
        <path d="M76 30H101M76 38H101M76 46H101M76 54H101" />
        <circle cx="89" cy="74" r="7" fill={SUN} />
      </g>
      <Box a={[-30, 250, top]} b={[30, 308, top + 12]} r={AMBER} l={AMBER} />
    </>
  );
}

/** Folds flat card into open cartons. */
function Erector() {
  return (
    <>
      <Box a={[-218, -66, 0]} b={[-95, 66, 138]} />
      <g transform={onLeft(-218, 66, 138)}>
        <path d="M0 0H123V18H0Z" fill={AMBER} stroke="none" /><path d="M0 18H123" />
        <rect x="18" y="36" width="52" height="46" rx="5" fill={BELT} />
        <path d="M26 74L54 44" stroke={W} strokeWidth="4" />
        <path d="M86 44H108M86 52H108M86 60H108" />
      </g>
      <path d={poly([-95, -52, 56], [-95, 52, 56], [-95, 52, 128], [-95, -52, 128])} fill={INK} />
    </>
  );
}

const ticks = (from: number, to: number, gap: number, line: (v: number) => [V3, V3]) => {
  let d = "";
  for (let v = from; v <= to; v += gap) {
    const [a, b] = line(v);
    d += `M${at(...a)}L${at(...b)}`;
  }
  return d;
};

function GatePost() {
  const bars = [0, 1, 2, 3];
  return (
    <>
      <Box a={[228, 66, 0]} b={[326, 86, 222]} l={GREEN} />
      <g transform={onLeft(228, 86, 222)}>
        <rect x="18" y="26" width="62" height="64" rx="7" fill={INK} />
        <rect x="23" y="31" width="52" height="46" rx="3" fill={W} />
        <g transform="translate(27 30)" stroke="none" fill={AMBER}>
          {bars.map((i) => <rect key={i} x={2 + i * 11} width="8" {...k(`bar${i}`)} />)}
        </g>
        <path d="M0 150H98V166H0ZM0 178H98V194H0Z" fill={AMBER} stroke="none" /><path d="M0 150H98M0 166H98M0 178H98M0 194H98" />
        <circle cx="49" cy="112" r="7" fill={W} />
        <circle cx="49" cy="112" r="4.500" fill={AMBER} stroke="none" {...k("lampTape")} />
      </g>
    </>
  );
}

function Cart() {
  const wheel = (y: number) => (
    <g transform={onRight(195, y, 12)}>
      <circle r="12" fill={INK} /><circle r="5" fill={W} />
    </g>
  );
  return (
    <g {...k("cart")}>
      <Box a={[105, 400, 10]} b={[195, 500, 42]} l={AMBER} />
      {wheel(422)}{wheel(478)}
      <path d="M10 10H80M10 16H80" transform={onLeft(105, 500, 42)} />
      <Drum x={150} y={448} z={42} r={34} h={62} band={GREEN} />
      <path d={`M${at(118, 492, 42)}v-20`} strokeWidth="3" />
      <circle cx={at(118, 492, 42)[0]} cy={at(118, 492, 42)[1] - 25} r="6" fill={W} />
      <circle cx={at(118, 492, 42)[0]} cy={at(118, 492, 42)[1] - 25} r="6" fill={AMBER} {...k("beacon")} />
    </g>
  );
}

const Limb = ({ id, w }: { id: string; w: number }) => (
  <g fill="none" strokeLinecap="round">
    <path {...k(id)} stroke={INK} strokeWidth={w + 2.6} />
    <path {...k(id)} stroke={W} strokeWidth={w} />
    <path {...k(id)} stroke={INK} strokeWidth="1.300" strokeDasharray="0 34 44 200" />
  </g>
);

function Arm() {
  return (
    <>
      <Limb id="arm1" w={30} />
      <g transform={`translate(${SHOULDER})`}><circle r="20" fill={W} /><circle r="11" fill={AMBER} /></g>
      <Limb id="arm2" w={21} />
      <g {...k("elbow")}><circle r="18" fill={W} /><circle r="9.500" fill={AMBER} /></g>
      <g {...k("hand")}>
        <path d="M-4 -34H4V-9H-4Z" fill={BELT} />
        <circle cy="-36" r="12" fill={W} /><circle cy="-36" r="5.500" fill={GREEN} />
        <path d="M-17 -9A17 8 0 0 1 17 -9V-5A17 8 0 0 1 -17 -5Z" fill={AMBER} />
        <path d="M-17 -9A17 8 0 0 0 17 -9" fill="none" />
      </g>
    </>
  );
}

const mouth = (() => {
  // Cartons show only once past the erector's opening (the plane x = -95).
  const [lx, ly] = at(-95, 60, 130);
  const [rx, ry] = at(-95, -62, 130);
  return `M${lx} 800V${ly}L${rx} ${ry}V-50H1700V800Z`;
})();

/**
 * The hero scene, in isometric line art: film is printed, formed into pouches,
 * packed by the arm and taped shut. Painted back to front; motion comes from pose().
 */
export function PackagingLine({ className }: { className?: string }) {
  return (
    <SceneClock className={className}>
      <svg
        viewBox="0 0 1600 720"
        preserveAspectRatio="xMaxYMax meet"
        className="supersample absolute right-0 bottom-0 aspect-[20/9] h-full max-w-none xl:aspect-auto xl:w-full"
        role="img"
        aria-label="An automated packaging line: a film roll is printed in four inks, formed into pouches, packed into cartons by a robot arm and taped shut"
      >
        <defs>
          <clipPath id="hl-pouch"><path d={POUCH} /></clipPath>
          <clipPath id="hl-mouth"><path d={mouth} /></clipPath>
          {CYLINDERS.map((c) => (
            <clipPath key={c.ink} id={`hl-${c.ink}`}>
              <rect x={WEB.from - c.y} width={c.y - WEB.to} height={WEB.half * 2} />
            </clipPath>
          ))}
          <clipPath id="hl-belt-a"><path d={poly([-46, 64, 56], [46, 64, 56], [46, 250, 56], [-46, 250, 56])} /></clipPath>
          <clipPath id="hl-belt-b"><path d={poly([-95, -46, 56], [760, -46, 56], [760, 46, 56], [-95, 46, 56])} /></clipPath>
        </defs>

        <g stroke={INK} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" shapeRendering="geometricPrecision" fill="none">
          {/* Cart lane */}
          <path d={`M${at(90, 560)}L${at(90, 170)}L${at(212, 170)}L${at(212, 560)}`} strokeDasharray="7 7" strokeOpacity=".4" />

          {/* Arm pedestal */}
          <Box a={[-36, -158, 0]} b={[36, -88, 84]} t={INK} l={SHADE} />
          <path d="M14 18H40M14 26H40M14 34H40" transform={onLeft(-36, -88, 84)} />
          <Erector />

          {/* Far post of the taping gate, behind the conveyor */}
          <Box a={[258, -92, 0]} b={[296, -66, 200]} l={SHADE} />

          {/* Carton conveyor */}
          <Box a={[-95, -56, 0]} b={[760, 56, 56]} />
          <path d={poly([-95, -46, 56], [760, -46, 56], [760, 46, 56], [-95, 46, 56])} fill={BELT} />
          <g clipPath="url(#hl-belt-b)"><path {...k("beltB")} d={ticks(-250, 760, 50, (x) => [[x, -46, 56], [x, 46, 56]])} strokeOpacity=".35" /></g>
          <path d={poly([326, 56, 22], [760, 56, 22], [760, 56, 34], [326, 56, 34])} fill={AMBER} stroke="none" />
          <path d={line([326, 56, 22], [760, 56, 22]) + line([326, 56, 34], [760, 56, 34])} />

          <g clipPath="url(#hl-mouth)">
            {Array.from({ length: CARTONS }, (_, i) => <Carton key={i} id={i} />)}
          </g>
          <Box a={[258, -92, 200]} b={[296, 66, 222]} r={AMBER} />
          <GatePost />

          {/* Film and pouch line */}
          <Box a={[-56, 62, 0]} b={[56, 712, 56]} />
          <path d={poly([-46, 64, 56], [46, 64, 56], [46, 250, 56], [-46, 250, 56])} fill={BELT} />
          <g clipPath="url(#hl-belt-a)"><path {...k("beltA")} d={ticks(50, 350, 25, (y) => [[-46, y, 56], [46, y, 56]])} strokeOpacity=".35" /></g>
          <path d={poly([56, 62, 22], [56, 712, 22], [56, 712, 34], [56, 62, 34])} fill={GREEN} stroke="none" />
          {Array.from({ length: BAGS }, (_, i) => (
            <g key={i} {...k(`bag${BAGS - 1 - i}`)}><Bag id={`bag${BAGS - 1 - i}`} /></g>
          ))}
          <Former />
          <Press />
          <ParentRoll />
          <Arm />

          {/* Finished goods */}
          <Box a={[352, 172, 0]} b={[500, 300, 10]} t={AMBER} l={AMBER} r={SUN} />
          <StackedCarton x={356} y={176} z={10} />
          <StackedCarton x={428} y={176} z={10} />
          <StackedCarton x={356} y={238} z={10} tape={GREEN} />
          <StackedCarton x={428} y={238} z={10} />
          <StackedCarton x={356} y={176} z={56} />
          <StackedCarton x={428} y={176} z={56} tape={GREEN} />
          <StackedCarton x={356} y={238} z={56} />
          <Cart />
          <Drum x={300} y={330} z={0} r={31} h={66} band={AMBER} core={GREEN} />
          <Drum x={300} y={402} z={0} r={31} h={66} band={MINT} />
          <Drum x={366} y={372} z={0} r={31} h={44} band={INK} />
        </g>
      </svg>
    </SceneClock>
  );
}
