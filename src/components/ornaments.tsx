/* Original ornamental SVG artwork — all drawn procedurally, no external assets. */
import { useId } from "react";
import { archPath, petalRing, r2, sagPoints, seeded } from "@/lib/svg";

/* ───────────────────────────── Jali (lattice) pattern ───────────────────────────── */
export function JaliPattern({
  id,
  size = 48,
  stroke = "#C8A66A",
  opacity = 0.35,
  width = 1,
}: {
  id: string;
  size?: number;
  stroke?: string;
  opacity?: number;
  width?: number;
}) {
  const s = size;
  const h = s / 2;
  const q = s * 0.29;
  // 8-pointed star (two overlapping squares) + linking cross: classic Mughal jali
  const star = `M${h} ${h - q * 1.25}L${h + q * 0.5} ${h - q * 0.5}L${h + q * 1.25} ${h}L${h + q * 0.5} ${h + q * 0.5}L${h} ${
    h + q * 1.25
  }L${h - q * 0.5} ${h + q * 0.5}L${h - q * 1.25} ${h}L${h - q * 0.5} ${h - q * 0.5}Z`;
  const sq = `M${h - q} ${h - q}H${h + q}V${h + q}H${h - q}Z`;
  return (
    <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
      <g fill="none" stroke={stroke} strokeWidth={width} opacity={opacity}>
        <path d={star} />
        <path d={sq} transform={`rotate(45 ${h} ${h})`} />
        <path d={`M0 0L${h - q * 0.5} ${h - q * 0.5}M${s} 0L${h + q * 0.5} ${h - q * 0.5}M0 ${s}L${h - q * 0.5} ${h + q * 0.5}M${s} ${s}L${h + q * 0.5} ${h + q * 0.5}`} />
        <circle cx={h} cy={h} r={q * 0.32} />
      </g>
    </pattern>
  );
}

/* ───────────────────────────── Arch frame ───────────────────────────── */
export function ArchFrame({
  w = 300,
  h = 460,
  spring = 220,
  lobes = 5,
  className,
  stroke = "#C8A66A",
  fill = "none",
  inset = 14,
  strokeWidth = 1.6,
}: {
  w?: number;
  h?: number;
  spring?: number;
  lobes?: number;
  className?: string;
  stroke?: string;
  fill?: string;
  inset?: number;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <path d={archPath(w, h, spring, 0)} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <g transform={`translate(${inset} ${inset})`}>
        <path
          d={archPath(w - inset * 2, h - inset, spring - inset * 0.2, lobes)}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth * 0.7}
          opacity={0.8}
        />
      </g>
    </svg>
  );
}

/* ───────────────────────────── Hanging lantern ───────────────────────────── */
export function Lantern({
  className,
  chain = 80,
  glow = "#FFD48A",
  metal = "#C8A66A",
  style,
}: {
  className?: string;
  chain?: number;
  glow?: string;
  metal?: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, "");
  const H = chain + 150;
  return (
    <svg viewBox={`0 0 80 ${H}`} className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`lg${uid}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#FFF6D8" />
          <stop offset="35%" stopColor={glow} />
          <stop offset="100%" stopColor="#9A5A1E" stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id={`lm${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#7A5B2A" />
          <stop offset="0.45" stopColor="#F2DCA6" />
          <stop offset="1" stopColor="#6E5024" />
        </linearGradient>
        <radialGradient id={`lh${uid}`}>
          <stop offset="0" stopColor={glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* chain */}
      <g stroke={metal} strokeWidth="1.2" fill="none">
        {Array.from({ length: Math.floor(chain / 8) }).map((_, i) => (
          <ellipse key={i} cx="40" cy={4 + i * 8} rx={i % 2 ? 1.4 : 2.4} ry="4" />
        ))}
      </g>
      <g transform={`translate(0 ${chain})`}>
        {/* halo */}
        <circle cx="40" cy="70" r="58" fill={`url(#lh${uid})`} className="lantern-halo" />
        {/* top dome + finial */}
        <path d="M40 0 L43 8 L37 8Z" fill={`url(#lm${uid})`} />
        <path d="M22 26 Q24 10 40 8 Q56 10 58 26Z" fill={`url(#lm${uid})`} />
        <path d="M18 26 H62 L58 32 H22Z" fill={`url(#lm${uid})`} />
        {/* glowing body with pierced panels */}
        <path d="M22 32 Q16 70 26 104 H54 Q64 70 58 32Z" fill={`url(#lg${uid})`} />
        <g fill="none" stroke="#6E5024" strokeWidth="1.3" opacity="0.85">
          <path d="M22 32 Q16 70 26 104 M58 32 Q64 70 54 104 M40 32 V104" />
          <path d="M31 32 Q27 70 33 104 M49 32 Q53 70 47 104" opacity="0.7" />
          {[44, 58, 72, 86].map((y) => (
            <path key={y} d={`M${y < 70 ? 20 : 21} ${y} Q40 ${y + 5} ${y < 70 ? 60 : 59} ${y}`} opacity="0.55" />
          ))}
        </g>
        {/* pierced star motifs */}
        <g fill="#FFF8E2" opacity="0.9">
          {[
            [31, 52],
            [49, 52],
            [40, 66],
            [31, 82],
            [49, 82],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 4}L${x + 1.2} ${y - 1.2}L${x + 4} ${y}L${x + 1.2} ${y + 1.2}L${x} ${y + 4}L${x - 1.2} ${y + 1.2}L${x - 4} ${y}L${x - 1.2} ${y - 1.2}Z`} />
          ))}
        </g>
        {/* base + drop */}
        <path d="M24 104 H56 L50 114 H30Z" fill={`url(#lm${uid})`} />
        <path d="M34 114 Q40 132 46 114Z" fill={`url(#lm${uid})`} />
        <circle cx="40" cy="134" r="3" fill={metal} />
        <path d="M37 136 Q40 150 43 136" stroke={metal} strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}

/* ───────────────────────────── Marigold / flower garland ───────────────────────────── */
type GarlandProps = {
  width: number;
  sag: number;
  colors?: string[];
  strands?: number;
  strandLen?: number;
  className?: string;
  bud?: number;
  seed?: number;
  style?: React.CSSProperties;
};
export function Garland({
  width,
  sag,
  colors = ["#E8A23A", "#F2C14E", "#D9822B"],
  strands = 5,
  strandLen = 70,
  className,
  bud = 7,
  seed = 7,
  style,
}: GarlandProps) {
  const rnd = seeded(seed);
  const pts = sagPoints(bud, bud, width - bud, bud, sag, Math.floor(width / (bud * 1.45)));
  const H = bud * 2 + sag + strandLen + 20;
  const strandXs = Array.from({ length: strands }, (_, i) => Math.round(((i + 1) / (strands + 1)) * (pts.length - 1)));
  return (
    <svg viewBox={`0 0 ${width} ${H}`} className={className} style={style} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      {strandXs.map((pi, si) => {
        const [sx, sy] = pts[pi];
        const n = Math.floor(strandLen / (bud * 1.5));
        return (
          <g key={si} className="strand" style={{ transformOrigin: `${sx}px ${sy}px`, animationDelay: `${-si * 0.7}s` }}>
            <line x1={sx} y1={sy} x2={sx} y2={sy + strandLen} stroke="#5d4a22" strokeWidth="0.6" />
            {Array.from({ length: n }).map((_, k) => (
              <circle
                key={k}
                cx={sx}
                cy={sy + bud + k * bud * 1.5}
                r={bud * (k === n - 1 ? 0.55 : 0.7)}
                fill={k === n - 1 ? "#FFF3DC" : colors[(k + si) % colors.length]}
              />
            ))}
            <path d={`M${sx} ${sy + strandLen} l-3 9 h6z`} fill="#C8A66A" />
          </g>
        );
      })}
      {pts.map(([x, y], i) => {
        const c = colors[Math.floor(rnd() * colors.length)];
        return (
          <g key={i}>
            <circle cx={r2(x)} cy={r2(y)} r={bud} fill={c} />
            <circle cx={r2(x - bud * 0.25)} cy={r2(y - bud * 0.3)} r={bud * 0.45} fill="#fff" opacity="0.18" />
            <circle cx={r2(x)} cy={r2(y)} r={bud * 0.98} fill="none" stroke="#000" strokeOpacity="0.12" strokeDasharray="2 2" />
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────────── Fairy lights ───────────────────────────── */
export function FairyLights({
  width,
  sag,
  count = 24,
  className,
  color = "#FFE3A3",
  style,
}: {
  width: number;
  sag: number;
  count?: number;
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  const pts = sagPoints(0, 4, width, 4, sag, count);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${r2(x)} ${r2(y)}`).join("");
  return (
    <svg viewBox={`0 0 ${width} ${sag + 20}`} className={className} style={style} aria-hidden="true" preserveAspectRatio="none">
      <path d={d} stroke="#3a3423" strokeWidth="0.8" fill="none" opacity="0.7" vectorEffect="non-scaling-stroke" />
      {pts.slice(1, -1).map(([x, y], i) => (
        <g key={i} className="twinkle" style={{ animationDelay: `${(i * 0.37) % 3}s` }}>
          <circle cx={r2(x)} cy={r2(y + 3)} r="5" fill={color} opacity="0.25" />
          <circle cx={r2(x)} cy={r2(y + 3)} r="1.8" fill="#FFF8E6" />
        </g>
      ))}
    </svg>
  );
}

/* ───────────────────────────── Divider ornament ───────────────────────────── */
export function Divider({ className, color = "#C8A66A" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 320 30" className={className} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1" strokeLinecap="round">
        <path className="draw" pathLength={1} d="M6 15 H118 M202 15 H314" />
        <path className="draw" pathLength={1} d="M118 15 C128 4 140 4 146 15 C140 26 128 26 118 15Z M202 15 C192 4 180 4 174 15 C180 26 192 26 202 15Z" />
      </g>
      <g fill={color}>
        <path d={`M160 3 L166 15 L160 27 L154 15Z`} />
        <circle cx="160" cy="15" r="2.2" fill="#FFF9EE" />
        <circle cx="146" cy="15" r="1.6" />
        <circle cx="174" cy="15" r="1.6" />
        <circle cx="6" cy="15" r="1.8" />
        <circle cx="314" cy="15" r="1.8" />
      </g>
    </svg>
  );
}

/* ───────────────────────────── Floral corner ───────────────────────────── */
export function FloralCorner({
  className,
  color = "#C8A66A",
  flower = "#C98694",
  style,
}: {
  className?: string;
  color?: string;
  flower?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round">
        <path className="draw" pathLength={1} d="M4 4 H150 M4 4 V150" />
        <path className="draw" pathLength={1} d="M12 12 H110 M12 12 V110" opacity="0.6" />
        <path className="draw" pathLength={1} d="M18 18 C60 22 90 40 100 80 C106 104 90 118 76 110 C64 103 70 86 84 88" />
        <path className="draw" pathLength={1} d="M18 18 C22 60 40 90 80 100 C104 106 118 90 110 76 C103 64 86 70 88 84" />
        <path className="draw" pathLength={1} d="M40 22 C70 10 104 14 130 30 M22 40 C10 70 14 104 30 130" />
      </g>
      {/* leaves */}
      <g fill={color} opacity="0.9">
        {[
          [60, 26, 20],
          [96, 22, -10],
          [26, 60, 70],
          [22, 96, 100],
          [118, 32, -20],
          [32, 118, 110],
        ].map(([x, y, a], i) => (
          <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 0 C6 -4 14 -4 18 0 C14 4 6 4 0 0Z" />
        ))}
      </g>
      {/* flower */}
      <g transform="translate(34 34)">
        <path d={petalRing(8, 2, 16, 6)} fill={flower} />
        <path d={petalRing(8, 1, 10, 4, Math.PI / 8)} fill="#FFF3E4" opacity="0.85" />
        <circle r="3.5" fill={color} />
      </g>
      <g transform="translate(84 88) scale(0.5)">
        <path d={petalRing(6, 2, 16, 7)} fill={flower} />
        <circle r="4" fill={color} />
      </g>
      <g transform="translate(88 84) scale(0.5)" />
    </svg>
  );
}

/* ───────────────────────────── Rose-like layered flower ───────────────────────────── */
export function Bloom({
  className,
  c1 = "#C98694",
  c2 = "#E8B4BE",
  c3 = "#FFF1EE",
  core = "#C8A66A",
  style,
}: {
  className?: string;
  c1?: string;
  c2?: string;
  c3?: string;
  core?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden="true">
      <path d={petalRing(10, 6, 42, 14)} fill={c1} />
      <path d={petalRing(10, 5, 32, 12, Math.PI / 10)} fill={c2} />
      <path d={petalRing(8, 3, 20, 9)} fill={c3} opacity="0.95" />
      <circle r="7" fill={core} />
      <circle r="3" fill="#FFF9EE" opacity="0.7" />
    </svg>
  );
}

/* ───────────────────────────── Paisley (buta) ───────────────────────────── */
export const paisleyPath =
  "M0 0 C-22 -6 -30 -34 -14 -52 C-2 -66 22 -62 26 -42 C30 -22 14 -10 0 0 Z M2 -14 C-10 -18 -14 -34 -6 -44 C2 -52 14 -48 14 -36";

/* ───────────────────────────── Gold medallion (used for the invitation seal) ───────────────────────────── */
export function Medallion({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`mg${uid}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#FFF1C9" />
          <stop offset="0.45" stopColor="#D8B776" />
          <stop offset="1" stopColor="#8A6630" />
        </radialGradient>
        <radialGradient id={`mr${uid}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#9E4A5E" />
          <stop offset="0.6" stopColor="#672C3D" />
          <stop offset="1" stopColor="#3E1623" />
        </radialGradient>
      </defs>
      {/* wax-like scalloped edge */}
      <path d={petalRing(24, 74, 18, 10)} fill={`url(#mr${uid})`} />
      <circle r="80" fill={`url(#mr${uid})`} />
      <circle r="70" fill="none" stroke={`url(#mg${uid})`} strokeWidth="2.5" />
      <g className="seal-ring">
        <path d={petalRing(16, 38, 26, 8)} fill="none" stroke={`url(#mg${uid})`} strokeWidth="1.6" />
      </g>
      <path d={petalRing(8, 12, 26, 9, Math.PI / 8)} fill={`url(#mg${uid})`} opacity="0.95" />
      <circle r="12" fill={`url(#mg${uid})`} />
      <circle r="5" fill="#672C3D" />
      <g fill="#EAD7B3">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={r2(Math.cos(a) * 63)} cy={r2(Math.sin(a) * 63)} r="1.6" />;
        })}
      </g>
    </svg>
  );
}

/* ───────────────────────────── Floating petals (CSS driven) ───────────────────────────── */
export function Petals({
  count = 14,
  colors = ["#E8B4BE", "#C98694", "#F6DCC8"],
  className = "",
  seed = 3,
}: {
  count?: number;
  colors?: string[];
  className?: string;
  seed?: number;
}) {
  const rnd = seeded(seed);
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const left = rnd() * 100;
        const dur = 11 + rnd() * 10;
        const delay = -rnd() * dur;
        const size = 8 + rnd() * 12;
        const drift = (rnd() - 0.5) * 160;
        return (
          <span
            key={i}
            className="petal"
            style={
              {
                left: `${left}%`,
                width: size,
                height: size * 0.8,
                background: colors[i % colors.length],
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
                "--drift": `${drift}px`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/* ───────────────────────────── Gold dust (CSS driven, cheap) ───────────────────────────── */
export function GoldDust({ count = 30, className = "", seed = 11 }: { count?: number; className?: string; seed?: number }) {
  const rnd = seeded(seed);
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const dur = 9 + rnd() * 12;
        return (
          <span
            key={i}
            className="dust"
            style={
              {
                left: `${rnd() * 100}%`,
                top: `${rnd() * 100}%`,
                width: 1.5 + rnd() * 2.5,
                height: 1.5 + rnd() * 2.5,
                animationDuration: `${dur}s`,
                animationDelay: `${-rnd() * dur}s`,
                "--dx": `${(rnd() - 0.5) * 60}px`,
                "--dy": `${-40 - rnd() * 80}px`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
