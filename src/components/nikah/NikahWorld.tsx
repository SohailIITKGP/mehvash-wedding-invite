/**
 * Nikah venue interior: ivory arches with jali screens, burgundy drapes, a
 * floral backdrop, chandeliers, a carpeted floor and a low gaddi (stage)
 * where the groom sits with the Qazi sahab and two witnesses, the families
 * seated around. World units: x 0 → 1600, floor front edge ≈ y 1080.
 * The ceremony is shown in progress only — nothing implies it has concluded.
 */
import { memo, type CSSProperties } from "react";
import Figure, { FigureDefs, type FigureSpec } from "../figures/Figure";
import { archPath, petalRing, sagPoints, seeded } from "@/lib/svg";

type Placed = { s: FigureSpec; x: number; y: number; k: number; cls?: string };
const lap = (dx = 0): { hl: FigureSpec["hl"]; hr: FigureSpec["hr"] } => ({
  hl: [
    [-12 + dx, -48],
    [-12 + dx, -48],
  ],
  hr: [
    [12 + dx, -48],
    [12 + dx, -48],
  ],
});

const STAGE: Placed[] = [
  // witness (left)
  { s: { outfit: "sadri", head: "topi", top: "#F7F3EA", bottom: "#F7F3EA", accent: "#5a4650", beard: true, seated: true, ...lap() }, x: 600, y: 812, k: 0.92 },
  // groom
  { s: { outfit: "sherwani", head: "groom", top: "#F6EEDC", bottom: "#F6EEDC", accent: "#D9B26C", headColor: "#D9939A", seated: true, ...lap() }, x: 735, y: 818, k: 1.02 },
  // Qazi sahab
  { s: { outfit: "sadri", head: "topi", top: "#FBF8F0", bottom: "#FBF8F0", accent: "#3d3a40", beard: true, grey: true, seated: true, hl: [[-12, -48], [-12, -48]], hr: [[22, -78], [16, -82]], d: 3.2 }, x: 880, y: 818, k: 1 },
  // witness (right)
  { s: { outfit: "kurta", head: "topi", top: "#EAD7B3", bottom: "#F7F1E6", accent: "#6E1F33", beard: true, seated: true, ...lap() }, x: 1010, y: 812, k: 0.92 },
];

const SIDE: Placed[] = [
  // groom's & bride's elders on the left
  { s: { outfit: "sadri", head: "topi", top: "#FBF8F0", accent: "#6E1F33", beard: true, grey: true, seated: true, ...lap() }, x: 300, y: 900, k: 0.85 },
  { s: { outfit: "kurta", head: "hair", top: "#D9C9A8", accent: "#8a6a32", seated: true, ...lap() }, x: 400, y: 905, k: 0.85 },
  { s: { outfit: "sherwani", head: "safa", top: "#3e1f42", accent: "#D9B26C", headColor: "#E8B4BE", seated: true, ...lap() }, x: 200, y: 910, k: 0.85 },
  // right side
  { s: { outfit: "kurta", head: "topi", top: "#F2E3C6", accent: "#6E1F33", beard: true, seated: true, ...lap() }, x: 1200, y: 905, k: 0.85 },
  { s: { outfit: "suit", head: "hair", top: "#2E3550", accent: "#D4A1A6", seated: true, ...lap() }, x: 1300, y: 900, k: 0.85 },
  { s: { outfit: "sadri", head: "safa", top: "#FBF8F0", accent: "#2F5E4E", headColor: "#B23A55", seated: true, ...lap() }, x: 1400, y: 910, k: 0.85 },
];

const BACKS: Placed[] = Array.from({ length: 11 }, (_, i) => {
  const row = i < 5 ? 0 : 1;
  const idx = row ? i - 5 : i;
  const kinds: FigureSpec[] = [
    { outfit: "kurta", head: "topi", top: "#E8E0CF", view: "back", seated: true },
    { outfit: "anarkali", head: "dupatta", top: "#C76B86", headColor: "#F3C9D2", view: "back", seated: true },
    { outfit: "sherwani", head: "safa", top: "#6E1F33", headColor: "#F2B544", view: "back", seated: true },
    { outfit: "lehenga", head: "dupatta", top: "#5B3C88", headColor: "#EAD7B3", view: "back", seated: true },
    { outfit: "kurta", head: "hair", top: "#B9D3C2", view: "back", seated: true },
    { outfit: "anarkali", head: "dupatta", top: "#D98E3F", headColor: "#F4E9D6", view: "back", seated: true },
  ];
  const s = { ...kinds[(i * 5) % kinds.length], ...lap() };
  return row
    ? { s, x: 250 + idx * 220, y: 1120, k: 1.12, cls: "nk-guest" }
    : { s, x: 380 + idx * 210, y: 1030, k: 1.0, cls: "nk-guest" };
});


function Chandelier({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1="0" y1="-400" x2="0" y2="0" stroke="#B8925A" strokeWidth="2" />
      <circle className="nk-glow" r="120" fill="url(#nk-chand)" opacity="0.45" />
      {[0, 1, 2].map((t) => {
        const w = 70 - t * 18;
        const yy = 40 - t * 34;
        return (
          <g key={t}>
            <ellipse cx="0" cy={yy} rx={w} ry={8} fill="none" stroke="#D9B26C" strokeWidth="2" />
            {Array.from({ length: 9 - t * 2 }).map((_, i, arr) => {
              const a = (i / (arr.length - 1)) * Math.PI;
              const dx = -Math.cos(a) * w;
              return (
                <g key={i} className="twinkle" style={{ animationDelay: `${(i * 0.3 + t) % 2.6}s` } as CSSProperties}>
                  <line x1={dx} y1={yy} x2={dx} y2={yy + 16} stroke="#EAD7B3" strokeWidth="0.8" />
                  <path d={`M${dx} ${yy + 14} l3 6 l-3 6 l-3 -6z`} fill="#FFF1CC" />
                  <circle cx={dx} cy={yy - 4} r="3" fill="#FFE2A8" />
                </g>
              );
            })}
          </g>
        );
      })}
      <path d="M0 50 l5 14 l-5 14 l-5 -14z" fill="#FFF1CC" />
    </g>
  );
}

function Jali({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const id = `nk-jali-${x}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={archPath(w, h, h * 0.45, 7)} transform={`translate(${x} ${y})`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="#F2C27F" opacity="0.75" />
        <rect x={x} y={y} width={w} height={h} fill="url(#nk-jali)" />
      </g>
      <path d={archPath(w, h, h * 0.45, 7)} transform={`translate(${x} ${y})`} fill="none" stroke="#C9A35E" strokeWidth="5" />
    </g>
  );
}

function FlowerWall() {
  const rr = seeded(55);
  return (
    <g>
      <path d={archPath(560, 470, 210, 9)} transform="translate(520 330)" fill="#F6E9DA" />
      <clipPath id="nk-fw">
        <path d={archPath(560, 470, 210, 9)} transform="translate(520 330)" />
      </clipPath>
      <g clipPath="url(#nk-fw)">
        {Array.from({ length: 150 }).map((_, i) => {
          const x = 520 + rr() * 560;
          const y = 330 + rr() * 470;
          const r = 8 + rr() * 12;
          const c = ["#F6DCC8", "#FFFDF6", "#E8B4BE", "#F3C9D2", "#EAD7B3"][i % 5];
          return <path key={i} d={petalRing(6, 0, r, r * 0.55, rr() * 3)} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} fill={c} opacity="0.95" />;
        })}
        {Array.from({ length: 22 }).map((_, i) => (
          <path key={`l${i}`} d={`M0 0 c8 -6 18 -6 24 0 c-8 6 -18 6 -24 0z`} transform={`translate(${(530 + rr() * 540).toFixed(1)} ${(340 + rr() * 460).toFixed(1)}) rotate(${(rr() * 360).toFixed(0)})`} fill="#8D9B72" opacity="0.8" />
        ))}
      </g>
      <path d={archPath(560, 470, 210, 9)} transform="translate(520 330)" fill="none" stroke="#C9A35E" strokeWidth="6" />
      {/* hanging strands in the arch */}
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 560 + i * 40;
        const len = 60 + Math.abs(6 - i) * -6 + 60;
        return (
          <g key={i} transform={`translate(${x} 400)`}>
            <g className="strand" style={{ animationDelay: `${-i * 0.35}s` }}>
              {Array.from({ length: Math.floor(len / 9) }).map((_, k) => (
                <circle key={k} cx="0" cy={k * 9} r="3.4" fill={k % 4 === 3 ? "#E8B4BE" : "#FFFDF6"} />
              ))}
            </g>
          </g>
        );
      })}
    </g>
  );
}

function NikahWorld() {
  const rnd = seeded(27128);
  const dust = Array.from({ length: 30 }, () => [rnd() * 1600, 100 + rnd() * 700, 1 + rnd() * 2]);
  return (
    <>
      <FigureDefs />
      <defs>
        <linearGradient id="nk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9DCC5" />
          <stop offset="1" stopColor="#F7EEDF" />
        </linearGradient>
        <radialGradient id="nk-chand">
          <stop offset="0" stopColor="#FFE6B0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE6B0" stopOpacity="0" />
        </radialGradient>
        <pattern id="nk-jali" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#EAD7B3" />
          <circle cx="13" cy="13" r="9" fill="#5a2f3a" opacity="0.85" />
          <path d="M13 4 L22 13 L13 22 L4 13Z" fill="#EAD7B3" />
          <circle cx="13" cy="13" r="3" fill="#5a2f3a" opacity="0.85" />
        </pattern>
        <linearGradient id="nk-carpet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a2438" />
          <stop offset="1" stopColor="#4a1222" />
        </linearGradient>
        <linearGradient id="nk-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF1CC" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFF1CC" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="nk-warm" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#FFE2B0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFE2B0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* wall */}
      <rect x="-300" y="-700" width="2200" height="1560" fill="url(#nk-wall)" />
      <rect x="-300" y="-700" width="2200" height="700" fill="#E3D3B8" />
      {/* cornice */}
      <rect x="-300" y="150" width="2200" height="16" fill="#D9C39C" />
      <path d={`M-300 166 ${Array.from({ length: 56 }, (_, i) => `q20 22 40 0`).join(" ")}`} stroke="#C9A35E" strokeWidth="2" fill="none" />
      {/* side arches with jali */}
      <Jali x={80} y={300} w={240} h={500} />
      <Jali x={1280} y={300} w={240} h={500} />
      <Jali x={-230} y={330} w={220} h={470} />
      <Jali x={1610} y={330} w={220} h={470} />
      {/* drapes (burgundy with ivory sheers) */}
      {[
        [0, 1],
        [1600, -1],
        [470, 1],
        [1130, -1],
      ].map(([x, dir], i) => (
        <g key={i}>
          <path d={`M${x} 170 C${x + dir * 60} 300 ${x + dir * 20} 600 ${x + dir * 46} 860 L${x - dir * 30} 860 L${x - dir * 30} 170Z`} fill="#6E1F33" />
          <path d={`M${x} 170 C${x + dir * 40} 300 ${x + dir * 10} 560 ${x + dir * 30} 860`} stroke="#8E2C43" strokeWidth="6" fill="none" />
          <path d={`M${x + dir * 6} 170 C${x + dir * 90} 260 ${x + dir * 60} 520 ${x + dir * 80} 860`} stroke="#FFF7EC" strokeOpacity="0.5" strokeWidth="18" fill="none" />
          <circle cx={x + dir * 20} cy="420" r="10" fill="#D9B26C" />
        </g>
      ))}
      {/* swag across the top */}
      {[0, 400, 800, 1200].map((x) => (
        <path key={x} d={`M${x} 170 Q${x + 200} 270 ${x + 400} 170`} stroke="#6E1F33" strokeWidth="22" fill="none" />
      ))}
      {[0, 400, 800, 1200].map((x) => (
        <path key={`g${x}`} d={`M${x} 176 Q${x + 200} 262 ${x + 400} 176`} stroke="#D9B26C" strokeWidth="2" fill="none" />
      ))}
      <FlowerWall />
      <rect x="0" y="0" width="1600" height="900" fill="url(#nk-warm)" />

      {/* chandeliers */}
      <Chandelier x={800} y={210} s={1.1} />
      <Chandelier x={360} y={150} s={0.8} />
      <Chandelier x={1240} y={150} s={0.8} />
      {/* fairy garland across */}
      {(() => {
        const pts = sagPoints(-100, 190, 1700, 190, 70, 60);
        return pts.map(([x, y], i) => <circle key={i} className="twinkle" style={{ animationDelay: `${(i * 0.21) % 2.6}s` }} cx={x} cy={y} r="2.4" fill="#FFD48A" />);
      })()}

      {/* floor & carpet */}
      <rect x="-300" y="860" width="2200" height="400" fill="#D8C4A2" />
      <path d="M-120 1260 L260 860 L1340 860 L1720 1260Z" fill="url(#nk-carpet)" />
      <path d="M-80 1240 L280 872 L1320 872 L1680 1240" stroke="#D9B26C" strokeWidth="4" fill="none" />
      <path d="M-40 1220 L300 884 L1300 884 L1640 1220" stroke="#D9B26C" strokeWidth="1.5" strokeDasharray="6 6" fill="none" />
      <g fill="#D9B26C" opacity="0.5">
        {[0, 1, 2].map((r) =>
          Array.from({ length: 6 + r * 2 }).map((_, i, a) => {
            const y = 920 + r * 90;
            const span = 960 + r * 300;
            const x = 800 - span / 2 + (i + 0.5) * (span / a.length);
            return <path key={`${r}-${i}`} d={petalRing(4, 2, 12 + r * 3, 6 + r)} transform={`translate(${x} ${y})`} />;
          }),
        )}
      </g>

      {/* low stage with gaddi & bolsters */}
      <path d="M470 800 L1130 800 L1160 840 L440 840Z" fill="#EFE3CB" />
      <rect x="440" y="840" width="720" height="20" fill="#D9C39C" />
      <path d="M440 860 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0 q30 16 60 0" stroke="#E8A23A" strokeWidth="6" fill="none" strokeDasharray="0.1 7" strokeLinecap="round" />
      <rect x="520" y="780" width="560" height="26" rx="10" fill="#FFF9EE" stroke="#D9B26C" />
      {[560, 1040].map((x) => (
        <g key={x}>
          <rect x={x - 30} y="744" width="60" height="38" rx="18" fill="#8E2C43" />
          <rect x={x - 30} y="744" width="12" height="38" rx="5" fill="#D9B26C" />
          <rect x={x + 18} y="744" width="12" height="38" rx="5" fill="#D9B26C" />
        </g>
      ))}

      {/* soft pool of chandelier light on the gaddi */}
      <path className="nk-glow" d="M740 260 L860 260 L1120 860 L480 860Z" fill="url(#nk-cone)" opacity="0.5" />
      <ellipse cx="800" cy="822" rx="300" ry="20" fill="#5a2f3a" opacity="0.12" />
      <g className="nk-stage">
        {STAGE.map((p, i) => (
          <Figure key={i} s={p.s} x={p.x} y={p.y} scale={p.k} />
        ))}
      </g>
      {/* floor cushions for family */}
      {SIDE.map((p, i) => (
        <ellipse key={`c${i}`} cx={p.x} cy={p.y} rx="46" ry="9" fill="#8E2C43" />
      ))}
      <g className="nk-family">
        {SIDE.map((p, i) => (
          <Figure key={i} s={p.s} x={p.x} y={p.y} scale={p.k} className="nk-fam" />
        ))}
      </g>
      {/* candle-like warm dust */}
      <g fill="#FFE2A8">
        {dust.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity="0.5" className="twinkle" style={{ animationDelay: `${(i * 0.37) % 2.6}s` }} />
        ))}
      </g>
      {/* guests in the foreground, seen from behind */}
      <g>
        {BACKS.map((p, i) => (
          <g key={i} className={p.cls}>
            <Figure s={p.s} x={p.x} y={p.y} scale={p.k} />
          </g>
        ))}
      </g>
    </>
  );
}

/** Static artwork: never needs to re-render after mount. */
export default memo(NikahWorld);
