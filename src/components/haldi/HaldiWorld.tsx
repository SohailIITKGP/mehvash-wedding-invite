/**
 * Haldi — a sunlit heritage courtyard (original artwork, drawn procedurally).
 * World units: 1600 × 1000, floor line at y = 820, bride seated at x = 800.
 * Layers are grouped by class so the scene timeline in Haldi.tsx can reveal them.
 * Elements that loop (sway) sit in an inner <g> so GSAP and CSS never fight
 * over the same transform.
 */
import { memo } from "react";
import { archPath, petalRing, r2, sagPoints, seeded } from "@/lib/svg";
import { JaliPattern } from "../ornaments";
import HaldiBride from "./HaldiBride";

const FLOOR = 820;
const MARIGOLD = ["#E8892A", "#F4B63A", "#D9661E", "#FFD36B"];
const SOFT = ["#FFF3DA", "#F5B79A", "#FBD3BE"];

const swayStyle = (dl: number, d = 6): React.CSSProperties => ({
  transformBox: "fill-box",
  transformOrigin: "50% 0",
  animationDelay: `${dl}s`,
  animationDuration: `${d}s`,
});

/** Reusable flower artwork (defined once, placed with <use> to keep the page light). */
const FLOWER_KINDS = [
  // marigolds: ruffled double rings
  { id: "hd-f0", outer: "#E8892A", inner: "#F4A93A", core: "#C9661A", kind: "mg" },
  { id: "hd-f1", outer: "#F4B63A", inner: "#FFD36B", core: "#E0962A", kind: "mg" },
  { id: "hd-f2", outer: "#D9661E", inner: "#EC8A2C", core: "#B44E14", kind: "mg" },
  // soft blooms: peach rose, cream, white jasmine-like
  { id: "hd-f3", outer: "#F2A98A", inner: "#FBD3BE", core: "#C8A66A", kind: "soft" },
  { id: "hd-f4", outer: "#FFF0D6", inner: "#FFFDF6", core: "#E3B24A", kind: "soft" },
  { id: "hd-f5", outer: "#FFFDF6", inner: "#FFFFFF", core: "#F4B63A", kind: "jas" },
] as const;

function FlowerDefs() {
  return (
    <>
      {FLOWER_KINDS.map((f) => (
        <g id={f.id} key={f.id}>
          {f.kind === "mg" ? (
            <>
              <path d={petalRing(14, 2, 10, 2.9)} fill={f.outer} />
              <path d={petalRing(11, 0, 7, 2.6, 0.3)} fill={f.inner} />
              <path d={petalRing(8, 0, 4, 2, 0.1)} fill={f.outer} />
              <circle r="1.6" fill={f.core} />
            </>
          ) : f.kind === "soft" ? (
            <>
              <path d={petalRing(6, 0, 10, 5.4)} fill={f.outer} />
              <path d={petalRing(5, 0, 6.4, 3.8, 0.5)} fill={f.inner} />
              <circle r="2.2" fill={f.core} />
            </>
          ) : (
            <>
              <path d={petalRing(5, 0, 9, 3.4)} fill={f.outer} />
              <circle r="2" fill={f.core} />
            </>
          )}
        </g>
      ))}
    </>
  );
}

const KIND_BY_COLOR: Record<string, number> = {
  "#E8892A": 0,
  "#F4B63A": 1,
  "#F2A23A": 0,
  "#FFD36B": 1,
  "#D9661E": 2,
  "#F5B79A": 3,
  "#FBD3BE": 3,
  "#FFF3DA": 4,
  "#FFFDF6": 5,
};

function Flower({ x, y, r, c, kind }: { x: number; y: number; r: number; c?: string; c2?: string; kind?: number }) {
  const k = kind ?? KIND_BY_COLOR[c ?? "#E8892A"] ?? 0;
  return <use href={`#hd-f${k}`} transform={`translate(${r2(x)} ${r2(y)}) scale(${r2(r / 10)})`} />;
}

/** A hanging strand of marigolds (genda ladi): beads drawn as round dashes (3 nodes instead of ~15). */
function Strand({ x, y, len, dl, step = 13, r = 6.4 }: { x: number; y: number; len: number; dl: number; step?: number; r?: number }) {
  const n = Math.max(1, Math.floor(len / step));
  const end = (n - 1) * step + r + 0.02;
  const dot = (from: number, period: number, color: string, w: number) => (
    <line x1="0" y1={from} x2="0" y2={end} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={`0.01 ${period - 0.01}`} />
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="strand" style={swayStyle(dl, 4.5 + (n % 3) * 0.6)}>
        <path d={`M0 0 V${n * step}`} stroke="#9C7430" strokeWidth="0.8" />
        {/* pattern of 4: orange, yellow, orange, cream (smaller) */}
        {dot(r, step * 2, "#E8892A", r * 2)}
        {n > 1 && dot(r + step, step * 4, "#F4B63A", r * 2)}
        {n > 3 && dot(r + step * 3, step * 4, "#FFF3DA", r * 1.6)}
        <circle cy={n * step + r + 6} r={r * 0.55} fill="#F5B79A" />
        <path d={`M0 ${n * step + r + 9} v10`} stroke="#C8A66A" strokeWidth="1.4" />
      </g>
    </g>
  );
}

/** Turmeric silk swag between two anchors on the cornice. */
function Swag({ x1, x2, y, sag, i }: { x1: number; x2: number; y: number; sag: number; i: number }) {
  const mx = (x1 + x2) / 2;
  return (
    <g className="hd-swag">
      <path d={`M${x1} ${y} Q${mx} ${y + sag * 2} ${x2} ${y} Q${mx} ${y + sag * 1.25} ${x1} ${y}Z`} fill={i % 2 ? "url(#hd-peach)" : "url(#hd-silk-h)"} />
      <path d={`M${x1} ${y} Q${mx} ${y + sag * 2} ${x2} ${y}`} stroke="url(#hd-brass)" strokeWidth="4" fill="none" />
      <path d={`M${x1} ${y} Q${mx} ${y + sag * 1.6} ${x2} ${y}`} stroke="#FFF2C8" strokeWidth="1" fill="none" opacity="0.6" />
      {/* floral knot at each anchor */}
      {[x1, x2].map((x) => (
        <g key={x} transform={`translate(${x} ${y + 6})`}>
          <circle r="13" fill="#E8892A" />
          <circle r="8" cx="-2" cy="-2" fill="#F4B63A" />
          <circle r="5" cx="9" cy="10" fill="#FFF3DA" />
        </g>
      ))}
    </g>
  );
}

/** Tall silk curtain, gathered with a floral tie-back. `flip` mirrors it. */
function Curtain({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 120) scale(${flip ? -1 : 1} 1)`}>
      <g className="hd-curtain-in sway" style={swayStyle(flip ? -2 : 0, 9)}>
        <path d="M-40 0 H70 C40 150 26 300 34 400 C80 470 74 600 58 700 H-40Z" fill="url(#hd-silk)" />
        <path d="M60 0 C30 150 18 300 26 400 C70 470 64 600 48 700" stroke="#FBE3B8" strokeWidth="9" fill="none" opacity="0.85" />
        <path d="M70 0 C40 150 26 300 34 400 C80 470 74 600 58 700" stroke="url(#hd-brass)" strokeWidth="4" fill="none" />
        {/* tie-back */}
        <path d="M-40 392 C0 376 30 386 40 402" stroke="url(#hd-brass)" strokeWidth="7" strokeLinecap="round" fill="none" />
        <Flower x={36} y={400} r={15} c="#E8892A" c2="#F4B63A" />
        <Flower x={50} y={386} r={10} c="#FFF3DA" c2="#FFFDF6" />
        <Flower x={24} y={414} r={10} c="#F5B79A" c2="#FBD3BE" />
        <path d="M38 416 v44 M46 412 v30" stroke="#C8A66A" strokeWidth="1.6" />
        <circle cx="38" cy="464" r="4.4" fill="#E8892A" />
        <circle cx="46" cy="446" r="3.6" fill="#F4B63A" />
      </g>
    </g>
  );
}

/** Ring of marigolds hung from the cornice, with strands — a floral jhoomar. */
function FloralJhoomar({ x, dl }: { x: number; dl: number }) {
  return (
    <g transform={`translate(${x} 120)`}>
      <g className="sway" style={swayStyle(dl, 7)}>
        <path d="M0 0 V110 M0 60 L-46 140 M0 60 L46 140" stroke="#9C7430" strokeWidth="1.4" fill="none" />
        <ellipse cy="140" rx="52" ry="14" fill="none" stroke="#E8892A" strokeWidth="13" strokeDasharray="0.1 11" strokeLinecap="round" />
        <ellipse cy="140" rx="52" ry="14" fill="none" stroke="#F4B63A" strokeWidth="9" strokeDasharray="0.1 11" strokeDashoffset="5.5" strokeLinecap="round" />
        {[-48, -30, -12, 6, 24, 42].map((sx, k) => (
          <Strand key={sx} x={sx} y={146 + Math.cos((sx / 52) * 1.5) * 10} len={50 + ((k * 23) % 40)} dl={dl - k * 0.4} step={11} r={4.6} />
        ))}
        <Flower x={0} y={110} r={11} c="#F5B79A" c2="#FFF3DA" />
      </g>
    </g>
  );
}

/** Polished brass bowl (urli / katori) with turmeric paste or floating petals. */
function Bowl({ x, y, w, fill = "paste" }: { x: number; y: number; w: number; fill?: "paste" | "water" | "petals" }) {
  const h = w * 0.36;
  return (
    <g transform={`translate(${x} ${y})`} className="hd-bowl">
      <ellipse cy={h + 4} rx={w * 0.55} ry={w * 0.08} fill="#6B4410" opacity="0.22" />
      <path d={`M${-w / 2} 0 C${-w / 2} ${h} ${-w * 0.2} ${h} 0 ${h} C${w * 0.2} ${h} ${w / 2} ${h} ${w / 2} 0Z`} fill="url(#hd-brass)" />
      <path d={`M${-w * 0.34} ${h * 0.25} C${-w * 0.3} ${h * 0.7} ${-w * 0.12} ${h * 0.82} 0 ${h * 0.84}`} stroke="#FFF2C8" strokeWidth="2.2" fill="none" opacity="0.55" />
      <ellipse rx={w / 2} ry={w * 0.1} fill="#B98A3E" />
      <ellipse rx={w / 2 - 4} ry={w * 0.1 - 2.4} fill={fill === "water" ? "#F3E3B8" : fill === "petals" ? "#F2A23A" : "url(#hd-paste)"} />
      {fill === "paste" && <ellipse cx={-w * 0.1} cy={-2} rx={w * 0.18} ry={w * 0.03} fill="#FFE59A" opacity="0.8" />}
      {fill === "water" &&
        [-0.28, -0.08, 0.14, 0.3].map((t, k) => <Flower key={k} x={t * w} y={(k % 2 ? -1 : 1) * w * 0.025} r={w * 0.06} c={MARIGOLD[k % 4]} c2="#FFE39A" />)}
      {fill === "petals" &&
        Array.from({ length: 9 }).map((_, k) => (
          <Flower key={k} x={(-0.36 + (k / 8) * 0.72) * w} y={-w * 0.04 - Math.sin((k / 8) * Math.PI) * w * 0.07} r={w * 0.07} c={MARIGOLD[k % 4]} c2={k % 3 ? "#FFE39A" : "#FFF3DA"} />
        ))}
      <ellipse rx={w / 2} ry={w * 0.1} fill="none" stroke="#F6E2AE" strokeWidth="1.6" />
    </g>
  );
}

/** Brass planter with soft sage foliage. */
function Planter({ x, flip }: { x: number; flip?: boolean }) {
  const leaves = [
    [-10, -60, -40],
    [6, -70, -10],
    [14, -60, 25],
    [-4, -50, -70],
    [10, -48, 60],
    [0, -84, 5],
  ];
  return (
    <g className="hd-plant">
    <g transform={`translate(${x} ${FLOOR + 6}) scale(${flip ? -1 : 1} 1)`}>
      <g className="sway" style={{ ...swayStyle(flip ? -3 : -1, 8), transformOrigin: "50% 100%" }}>
        {leaves.map(([lx, ly, rot], k) => (
          <path key={k} d="M0 0 C18 -20 18 -64 0 -92 C-18 -64 -18 -20 0 0Z" transform={`translate(${lx} ${ly + 40}) rotate(${rot})`} fill={k % 2 ? "#8D9B72" : "#66763F"} />
        ))}
        <Flower x={-18} y={-40} r={9} c="#F4B63A" c2="#FFE39A" />
        <Flower x={20} y={-52} r={8} c="#FFF3DA" c2="#FFFDF6" />
      </g>
      <path d="M-34 -6 L34 -6 L26 40 C20 50 -20 50 -26 40Z" fill="url(#hd-brass)" />
      <rect x="-38" y="-12" width="76" height="9" rx="3" fill="#B98A3E" />
      <path d="M-20 8 h40 M-18 20 h36" stroke="#8C6A30" strokeWidth="1.2" opacity="0.6" />
    </g>
    </g>
  );
}

function Bolster({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 742)`}>
      <rect x="-56" y="-22" width="112" height="44" rx="22" fill={color} />
      <rect x="-56" y="-22" width="112" height="44" rx="22" fill="url(#hd-roll)" />
      {[-24, 0, 24].map((bx) => (
        <rect key={bx} x={bx - 3} y="-22" width="6" height="44" fill="#C8A66A" opacity="0.85" />
      ))}
      <ellipse cx="-56" rx="8" ry="21" fill="#C8A66A" />
      <ellipse cx="56" rx="8" ry="21" fill="#C8A66A" />
    </g>
  );
}

function HaldiWorld() {
  const rnd = seeded(24);

  // central arch (frames the bride) and its floral wall
  const AX = 540;
  const AY = 160;
  const AW = 520;
  const central = archPath(AW, FLOOR - AY, 390, 9);
  const inner = archPath(AW - 56, FLOOR - AY - 28, 362, 9);
  const flowers: { x: number; y: number; r: number; c: string; c2: string; band: number }[] = [];
  for (let y = AY + 40; y < FLOOR + 10; y += 23) {
    for (let x = AX + 22; x < AX + AW - 14; x += 25) {
      const jx = (rnd() - 0.5) * 10;
      const jy = (rnd() - 0.5) * 8;
      const pick = rnd();
      const soft = pick > 0.8;
      const pal = soft ? SOFT : MARIGOLD;
      flowers.push({
        x: x + jx + (((y - AY) / 23) % 2 ? 12 : 0),
        y: y + jy,
        r: 12 + rnd() * 4,
        c: pal[Math.floor(rnd() * pal.length)],
        c2: soft ? "#FFFDF6" : "#FFE39A",
        band: Math.min(5, Math.floor(((y - AY) / (FLOOR - AY)) * 6)),
      });
    }
  }
  const leaves = Array.from({ length: 46 }).map(() => ({
    x: AX + 30 + rnd() * (AW - 60),
    y: AY + 70 + rnd() * (FLOOR - AY - 80),
    a: rnd() * 360,
  }));

  // petals scattered on the floor
  const floorPetals = Array.from({ length: 70 }).map(() => {
    const x = 180 + rnd() * 1240;
    const y = FLOOR + 40 + rnd() * 150;
    return { x, y, a: rnd() * 180, c: [...MARIGOLD, "#F5B79A", "#FFF3DA"][Math.floor(rnd() * 6)], s: 0.6 + ((y - FLOOR) / 180) * 0.8 };
  });

  // marigold fringe hanging from the cornice, in front of everything
  const fringe = Array.from({ length: 30 }).map((_, i) => {
    const x = -260 + i * 72 + (rnd() - 0.5) * 18;
    const inCentre = x > AX - 30 && x < AX + AW + 30;
    return { x, len: inCentre ? 44 + rnd() * 30 : 90 + rnd() * 110, dl: -rnd() * 4 };
  });

  return (
    <g>
      <defs>
        <linearGradient id="hd-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF1DC" />
          <stop offset="0.7" stopColor="#F5E1B9" />
          <stop offset="1" stopColor="#EBCB92" />
        </linearGradient>
        <linearGradient id="hd-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F1D9A8" />
          <stop offset="1" stopColor="#E2BF84" />
        </linearGradient>
        <linearGradient id="hd-silk" x1="0" x2="1">
          <stop offset="0" stopColor="#C9861A" />
          <stop offset="0.2" stopColor="#F2C14E" />
          <stop offset="0.38" stopColor="#DC9F2A" />
          <stop offset="0.6" stopColor="#F7D474" />
          <stop offset="0.8" stopColor="#E0A526" />
          <stop offset="1" stopColor="#F2C14E" />
        </linearGradient>
        <linearGradient id="hd-silk-h" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7D474" />
          <stop offset="0.6" stopColor="#E6AE34" />
          <stop offset="1" stopColor="#C9861A" />
        </linearGradient>
        <linearGradient id="hd-peach" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBD9BE" />
          <stop offset="1" stopColor="#EBA47E" />
        </linearGradient>
        <linearGradient id="hd-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8C6A30" />
          <stop offset="0.35" stopColor="#F3DDA5" />
          <stop offset="0.6" stopColor="#C8A66A" />
          <stop offset="1" stopColor="#7A5A26" />
        </linearGradient>
        <radialGradient id="hd-paste" cx="40%" cy="40%" r="70%">
          <stop offset="0" stopColor="#FFD24A" />
          <stop offset="1" stopColor="#E09A14" />
        </radialGradient>
        <linearGradient id="hd-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFD8AC" />
          <stop offset="1" stopColor="#F8EAD0" />
        </linearGradient>
        <linearGradient id="hd-roll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="hd-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF8E2" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF8E2" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hd-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF7DA" stopOpacity="1" />
          <stop offset="1" stopColor="#FFF7DA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hd-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4CC" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#FFE7A6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#FFE7A6" stopOpacity="0" />
        </radialGradient>
        <FlowerDefs />
        <JaliPattern id="hd-jali" size={26} stroke="#B98A3E" opacity={0.5} width={1} />
        <clipPath id="hd-wallclip">
          <path d={inner} transform={`translate(${AX + 28} ${AY + 28})`} />
        </clipPath>
      </defs>

      {/* ── wall, generously wider than the world so any screen shape is covered ── */}
      <rect x="-600" y="-200" width="2800" height={FLOOR + 200} fill="url(#hd-wall)" />

      {/* side & far arches with jali screens */}
      {[
        [210, 300, 270],
        [1120, 300, 270],
        [-130, 400, 210],
        [1520, 400, 210],
      ].map(([x, top, w], i) => {
        const d = archPath(w, FLOOR - top, w * 0.75, 7);
        const din = archPath(w - 36, FLOOR - top - 18, w * 0.75 - 18, 7);
        return (
          <g key={i} className="hd-arch">
            <path d={d} transform={`translate(${x} ${top})`} fill="#F7E7C6" stroke="#C8A66A" strokeWidth="2" />
            <path d={din} transform={`translate(${x + 18} ${top + 18})`} fill="url(#hd-stone)" />
            <path d={din} transform={`translate(${x + 18} ${top + 18})`} fill="url(#hd-jali)" />
            <path d={din} transform={`translate(${x + 18} ${top + 18})`} fill="none" stroke="#B98A3E" strokeWidth="1.4" />
          </g>
        );
      })}

      {/* pillars */}
      {[160, 500, 1100, 1440].map((x) => (
        <g key={x} className="hd-arch">
          <rect x={x - 22} y="150" width="44" height={FLOOR - 150} fill="#F3E0BA" />
          <rect x={x - 22} y="150" width="10" height={FLOOR - 150} fill="#fff" opacity="0.35" />
          <rect x={x + 12} y="150" width="10" height={FLOOR - 150} fill="#B98A3E" opacity="0.18" />
          <rect x={x - 30} y="150" width="60" height="18" fill="#E7CC97" />
          <rect x={x - 30} y={FLOOR - 26} width="60" height="26" fill="#E2C48C" />
          {[260, 420, 580].map((y) => (
            <path key={y} d={petalRing(8, 2, 10, 5)} transform={`translate(${x} ${y})`} fill="#D8B46E" opacity="0.55" />
          ))}
        </g>
      ))}

      {/* cornice with a scalloped edge */}
      <g className="hd-arch">
        <rect x="-600" y="96" width="2800" height="34" fill="#EAD2A0" />
        <rect x="-600" y="96" width="2800" height="6" fill="#C8A66A" />
        <path d={`M-600 130 ${Array.from({ length: 70 }).map((_, i) => `q20 18 40 0`).join(" ")}`} fill="#EAD2A0" />
        <rect x="-600" y="-200" width="2800" height="296" fill="#F6E6C4" />
        {[-200, 160, 500, 800, 1100, 1440, 1800].map((x) => (
          <g key={x} transform={`translate(${x} 96)`}>
            <path d="M-40 0 C-40 -38 -16 -56 0 -62 C16 -56 40 -38 40 0Z" fill="#F1DDB2" stroke="#C8A66A" strokeWidth="1.5" />
            <path d="M-2 -62 L0 -80 L2 -62Z" fill="#C8A66A" />
          </g>
        ))}
      </g>

      {/* ── central arch: the floral wall behind the bride ── */}
      <g className="hd-arch">
        <path d={central} transform={`translate(${AX} ${AY})`} fill="#F9EDD2" stroke="#C8A66A" strokeWidth="3" />
      </g>
      <g clipPath="url(#hd-wallclip)">
        <rect x={AX} y={AY} width={AW} height={FLOOR - AY} fill="#F9EDD2" />
        <g className="hd-wallbase">
        <rect x={AX} y={AY} width={AW} height={FLOOR - AY} fill="#B9671C" />
        {leaves.map((l, i) => (
          <ellipse key={i} cx={r2(l.x)} cy={r2(l.y)} rx="13" ry="5" transform={`rotate(${r2(l.a)} ${r2(l.x)} ${r2(l.y)})`} fill={i % 2 ? "#8D9B72" : "#66763F"} />
        ))}
        </g>
        {[0, 1, 2, 3, 4, 5].map((b) => (
          <g key={b} className={`hd-wall hd-wall-${b}`}>
            {flowers
              .filter((f) => f.band === b)
              .map((f, i) => (
                <Flower key={i} {...f} />
              ))}
          </g>
        ))}
        {/* light falling on the flower wall */}
        <ellipse className="hd-halo" cx="800" cy="520" rx="300" ry="320" fill="url(#hd-halo)" />
      </g>
      {/* marigold border tracing the arch */}
      <g className="hd-arch-garland">
        <path d={inner} transform={`translate(${AX + 28} ${AY + 28})`} fill="none" stroke="#E8892A" strokeWidth="22" strokeLinecap="round" strokeDasharray="0.1 19" />
        <path d={inner} transform={`translate(${AX + 28} ${AY + 28})`} fill="none" stroke="#F4B63A" strokeWidth="15" strokeLinecap="round" strokeDasharray="0.1 19" strokeDashoffset="9.5" />
        <path d={central} transform={`translate(${AX} ${AY})`} fill="none" stroke="url(#hd-brass)" strokeWidth="6" />
      </g>

      {/* sunlight: soft beams from the upper left */}
      <g className="hd-rays">
        <circle cx="120" cy="40" r="420" fill="url(#hd-sun)" opacity="0.7" />
        {[
          [-120, 260, 1240, 1520],
          [80, 340, 1360, 1640],
          [300, 420, 1520, 1700],
        ].map(([a, b, c, d], i) => (
          <path key={i} className="hd-ray" d={`M${a} -40 L${b} -40 L${d} ${FLOOR + 180} L${c} ${FLOOR + 180}Z`} fill="url(#hd-ray)" opacity={0.22 - i * 0.04} style={{ animationDelay: `${-i * 2.4}s` }} />
        ))}
      </g>

      {/* ── floor ── */}
      <rect x="-600" y={FLOOR} width="2800" height="400" fill="url(#hd-floor)" />
      <g stroke="#C8A66A" strokeOpacity="0.32" strokeWidth="1.2">
        {Array.from({ length: 21 }).map((_, i) => {
          const k = i - 10;
          return <path key={i} d={`M${800 + k * 70} ${FLOOR} L${800 + k * 170} ${FLOOR + 200}`} />;
        })}
        {[FLOOR + 22, FLOOR + 52, FLOOR + 92, FLOOR + 142].map((y) => (
          <path key={y} d={`M-600 ${y} H2200`} />
        ))}
      </g>
      {/* sunlit patches + shadows of the arcade on the floor */}
      <g className="hd-rays">
        {[260, 640, 1060].map((x, i) => (
          <path key={x} d={`M${x} ${FLOOR + 6} l170 0 l140 150 l-190 0Z`} fill="#FFF6DA" opacity={0.5 - i * 0.1} />
        ))}
      </g>
      <g className="hd-petals-floor">
        {floorPetals.map((p, i) => (
          <ellipse key={i} cx={r2(p.x)} cy={r2(p.y)} rx={r2(5 * p.s)} ry={r2(2.6 * p.s)} transform={`rotate(${r2(p.a)} ${r2(p.x)} ${r2(p.y)})`} fill={p.c} opacity="0.9" />
        ))}
      </g>

      {/* ── curtains + swags ── */}
      <g className="hd-drape">
        <Curtain x={480} />
      </g>
      <g className="hd-drape">
        <Curtain x={1120} flip />
      </g>
      {(
        [
          [-420, -100],
          [-100, 160],
          [160, 500],
          [1100, 1440],
          [1440, 1700],
          [1700, 2020],
        ] as const
      ).map(([a, b], i) => (
        <Swag key={a} x1={a} x2={b} y={124} sag={30 + ((b - a) / 340) * 14} i={i} />
      ))}
      {/* wide swag across the central arch */}
      <Swag x1={500} x2={1100} y={124} sag={40} i={1} />

      {/* ── dais, gaddi and bolsters ── */}
      <g className="hd-dais">
        <path d={`M470 ${FLOOR - 40} L1130 ${FLOOR - 40} L1160 ${FLOOR + 22} L440 ${FLOOR + 22}Z`} fill="#F7E7C6" />
        <rect x="440" y={FLOOR + 22} width="720" height="34" fill="url(#hd-silk-h)" />
        <rect x="440" y={FLOOR + 22} width="720" height="5" fill="url(#hd-brass)" />
        <path d={`M440 ${FLOOR + 56} ${Array.from({ length: 24 }).map(() => "q15 14 30 0").join(" ")}`} fill="#E6AE34" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={petalRing(6, 2, 8, 4)} transform={`translate(${470 + i * 60} ${FLOOR + 40})`} fill="#FFF2C8" opacity="0.8" />
        ))}
        <path d={`M470 ${FLOOR - 40} L1130 ${FLOOR - 40}`} stroke="url(#hd-brass)" strokeWidth="4" />
        {/* peach carpet with a gota border on the dais */}
        <path d={`M548 ${FLOOR - 36} L1052 ${FLOOR - 36} L1078 ${FLOOR + 18} L522 ${FLOOR + 18}Z`} fill="url(#hd-peach)" />
        <path d={`M548 ${FLOOR - 36} L1052 ${FLOOR - 36} L1078 ${FLOOR + 18} L522 ${FLOOR + 18}Z`} fill="none" stroke="url(#hd-brass)" strokeWidth="5" />
        <path d={`M560 ${FLOOR - 28} L1040 ${FLOOR - 28} L1062 ${FLOOR + 10} L538 ${FLOOR + 10}Z`} fill="none" stroke="#FFF2C8" strokeWidth="1.4" strokeDasharray="4 5" />
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={petalRing(8, 2, 9, 4.2)} transform={`translate(${620 + i * 60} ${FLOOR - 4}) scale(1 0.55)`} fill="#E8892A" opacity="0.55" />
        ))}
        {/* low gaddi */}
        <path d="M640 718 L960 718 L972 772 L628 772Z" fill="url(#hd-silk-h)" />
        <rect x="628" y="772" width="344" height="12" fill="url(#hd-brass)" />
        <path d="M640 718 L960 718" stroke="#FFF2C8" strokeWidth="2" opacity="0.7" />
        <Bolster x={640} color="#8D9B72" />
        <Bolster x={960} color="#EBA47E" />
      </g>

      {/* the bride */}
      <g className="hd-bride">
        <g transform="translate(800 728) scale(1.02)">
          <g className="bride-idle">
            <HaldiBride />
          </g>
        </g>
      </g>

      {/* ── haldi arrangement ── */}
      <g className="hd-props">
        <Bowl x={560} y={FLOOR - 62} w={74} />
        <Bowl x={1040} y={FLOOR - 62} w={74} />
        <Bowl x={612} y={FLOOR - 50} w={46} fill="petals" />
        <Bowl x={990} y={FLOOR - 50} w={46} />
      </g>
      <g className="hd-props">
        <Bowl x={800} y={FLOOR + 104} w={210} fill="water" />
        <Bowl x={560} y={FLOOR + 112} w={120} fill="petals" />
        <Bowl x={1040} y={FLOOR + 112} w={120} fill="petals" />
      </g>
      <Planter x={380} />
      <Planter x={1220} flip />

      {/* floral jhoomars */}
      <FloralJhoomar x={330} dl={-1} />
      <FloralJhoomar x={1270} dl={-3.5} />

      {/* marigold fringe along the cornice (foreground) */}
      <g className="hd-fringe">
        {fringe.map((f, i) => (
          <Strand key={i} x={f.x} y={130} len={f.len} dl={f.dl} />
        ))}
        {(() => {
          const pts = sagPoints(-600, 126, 2200, 126, 0, 140);
          return pts.map(([x, y], i) => <circle key={i} cx={r2(x)} cy={r2(y)} r={i % 3 ? 7 : 9} fill={i % 3 ? "#F4B63A" : "#E8892A"} />);
        })()}
      </g>

      {/* foreground flower heaps for depth */}
      <g className="hd-fg">
        {[
          [120, 1000, 1],
          [1480, 1000, -1],
        ].map(([cx, cy, s], g) => (
          <g key={g} transform={`translate(${cx} ${cy}) scale(${s} 1)`}>
            {[
              [-120, -10, 70, "#66763F"],
              [60, -30, 60, "#8D9B72"],
            ].map(([x, y, rr, c], k) => (
              <ellipse key={k} cx={x as number} cy={y as number} rx={rr as number} ry={(rr as number) * 0.4} transform={`rotate(${k ? -24 : 18} ${x} ${y})`} fill={c as string} />
            ))}
            {[
              [-80, -40, 44, 0],
              [-20, -70, 36, 1],
              [40, -36, 40, 2],
              [100, -10, 30, 4],
              [-150, -20, 34, 3],
              [10, -12, 26, 5],
            ].map(([x, y, rr, k]) => (
              <Flower key={k} x={x} y={y} r={rr} c={[...MARIGOLD, ...SOFT][k]} c2={k > 3 ? "#FFFDF6" : "#FFE39A"} />
            ))}
          </g>
        ))}
      </g>

      {/* sun motes */}
      <g className="hd-motes">
        {Array.from({ length: 26 }).map((_, i) => (
          <circle key={i} className="twinkle" cx={r2(200 + rnd() * 1200)} cy={r2(160 + rnd() * 560)} r={r2(1.6 + rnd() * 2.4)} fill="#FFF8E2" style={{ animationDelay: `${r2(-rnd() * 3)}s`, animationDuration: `${r2(2 + rnd() * 2.5)}s` }} />
        ))}
      </g>

      {/* warm dusk veil — lifts as the sun comes up at the start of the scene */}
      <rect className="hd-dim" x="-600" y="-200" width="2800" height="1400" fill="#6B4416" opacity="0" />
    </g>
  );
}

/** Static artwork: never needs to re-render after mount. */
export default memo(HaldiWorld);
