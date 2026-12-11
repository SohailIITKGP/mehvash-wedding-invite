/**
 * Articulated, stylised wedding characters (original artwork).
 * Local coordinates: feet at (0,0), standing height ≈ 200 units, facing the viewer.
 * Arms are 2-bone chains solved with IK from hand targets, then animated with
 * the generic `.lb` CSS loop (see globals.css). Faces are intentionally
 * featureless — an editorial illustration style, never a portrait.
 */
import type { CSSProperties, ReactNode } from "react";

export type Outfit = "kurta" | "sherwani" | "suit" | "sadri" | "band" | "anarkali" | "lehenga";
export type Head = "hair" | "safa" | "topi" | "shako" | "groom" | "dj" | "bun" | "dupatta" | "bald";
export type Prop = "none" | "dhol" | "trumpet" | "roshni" | "thaal" | "console";
type P = [number, number];

export type FigureSpec = {
  outfit: Outfit;
  head: Head;
  top: string; // main garment colour
  bottom?: string; // trousers / skirt colour
  accent?: string; // embroidery / border / jacket
  headColor?: string; // safa / dupatta colour
  skin?: string;
  beard?: boolean;
  grey?: boolean; // grey/white hair & beard (elders)
  prop?: Prop;
  /** hand targets: [from, to] for left & right (viewer's left/right) */
  hl?: [P, P];
  hr?: [P, P];
  d?: number; // loop duration (s)
  dl?: number; // phase delay (s)
  bob?: number; // body bounce in px
  sway?: number; // body sway in deg
  view?: "front" | "back";
  seated?: boolean;
};

const SH_L: P = [-18.5, -157];
const SH_R: P = [18.5, -157];
const L1 = 29;
const L2 = 29;
const deg = (r: number) => (r * 180) / Math.PI;

/** 2-bone IK → [upper, forearm] rotations (deg, 0 = hanging down). */
export function ik(sh: P, t: P, side: 1 | -1): [number, number] {
  const dx = t[0] - sh[0];
  const dy = t[1] - sh[1];
  let D = Math.hypot(dx, dy);
  D = Math.min(Math.max(D, 6), L1 + L2 - 0.5);
  const dir = Math.atan2(-dx, dy);
  const a = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + D * D - L2 * L2) / (2 * L1 * D))));
  const b = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2))));
  // side = 1 for the figure's left (viewer-left) arm → elbow bends outward
  const upper = dir + side * a;
  const fore = -side * (Math.PI - b);
  return [Math.round(deg(upper) * 10) / 10, Math.round(deg(fore) * 10) / 10];
}

function Loop({
  a0,
  a1,
  d,
  dl,
  children,
}: {
  a0: number;
  a1: number;
  d: number;
  dl: number;
  children: ReactNode;
}) {
  const moving = Math.abs(a1 - a0) > 0.5;
  const style = {
    transform: `rotate(${a0}deg)`,
    "--a0": `${a0}deg`,
    "--a1": `${a1}deg`,
    "--d": `${d}s`,
    "--dl": `${dl}s`,
  } as CSSProperties;
  return (
    <g className={moving ? "lb" : undefined} style={style}>
      {children}
    </g>
  );
}

function Arm({
  side,
  targets,
  sleeve,
  cuff,
  skin,
  d,
  dl,
  bare,
  stick,
}: {
  side: 1 | -1;
  targets: [P, P];
  sleeve: string;
  cuff: string;
  skin: string;
  d: number;
  dl: number;
  bare?: boolean;
  stick?: boolean;
}) {
  const sh = side === 1 ? SH_L : SH_R;
  const [u0, f0] = ik(sh, targets[0], side);
  const [u1, f1] = ik(sh, targets[1], side);
  return (
    <g transform={`translate(${sh[0]} ${sh[1]})`}>
      <Loop a0={u0} a1={u1} d={d} dl={dl}>
        <path d="M-5.2 0 C-5.6 10 -4.6 22 -4.2 30 L4.2 30 C4.6 22 5.6 10 5.2 0 C3 -4.5 -3 -4.5 -5.2 0Z" fill={sleeve} />
        <path d="M-5.2 0 C-5.6 10 -4.6 22 -4.2 30 L-1 30 C-1.6 20 -2 10 -1.5 -2Z" fill="#000" opacity="0.12" />
        <g transform="translate(0 29)">
          <Loop a0={f0} a1={f1} d={d} dl={dl}>
            <path d="M-4.2 0 C-4.2 10 -3.5 19 -3.3 24 L3.3 24 C3.5 19 4.2 10 4.2 0Z" fill={bare ? skin : sleeve} />
            {bare ? (
              <g fill="#C8A66A">
                <rect x="-3.6" y="18" width="7.2" height="1.6" rx="0.8" />
                <rect x="-3.6" y="20.6" width="7.2" height="1.6" rx="0.8" fill="#B23A55" />
              </g>
            ) : (
              <rect x="-3.6" y="20.5" width="7.2" height="3.5" fill={cuff} />
            )}
            <ellipse cx="0" cy="28.6" rx="3.7" ry="4.7" fill={skin} />
            {stick && <path d="M0 29 L3 47" stroke="#6b3d1f" strokeWidth="1.8" strokeLinecap="round" />}
          </Loop>
        </g>
      </Loop>
    </g>
  );
}

function HeadGear({ s }: { s: FigureSpec }) {
  const hair = s.grey ? "#d9d4cc" : "#241818";
  const hc = s.headColor ?? "#C9564B";
  const back = s.view === "back";
  switch (s.head) {
    case "safa":
    case "groom":
      return (
        <g>
          {/* pleated tail falling behind the shoulder */}
          <path d="M9 -6 C16 6 18 22 15 38 L10 38 C12 22 10 9 5 -1Z" fill={hc} opacity="0.95" />
          <path d="M-13.8 -2 C-15.5 -18 -8 -25 0 -25.5 C9 -25 15.5 -18 13.8 -2 C8 -7 -8 -7 -13.8 -2Z" fill={hc} />
          <g fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="0.9">
            <path d="M-13 -6 C-5 -14 6 -18 13 -16" />
            <path d="M-12 -12 C-4 -19 6 -22 11 -21" />
            <path d="M-13.5 -3 C-4 -10 8 -12 13.6 -8" />
          </g>
          <path d="M-13 -9 C-4 -16 6 -19 12 -18" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.9" fill="none" />
          {s.head === "groom" && !back && (
            <g>
              <path d="M2 -24 C0 -34 4 -42 12 -46 C8 -38 7 -31 5 -24Z" fill="#FFF7EC" />
              <circle cx="0" cy="-15" r="2.6" fill="#8E2C43" stroke="#F3DDA5" strokeWidth="0.9" />
              <path d="M-13.6 -3 C-5 -8 5 -8 13.6 -3" stroke="#D9B26C" strokeWidth="2.2" fill="none" />
              {Array.from({ length: 11 }).map((_, i) => {
                const x = -11.5 + i * 2.3;
                const len = 15 + (1 - Math.abs(i - 5) / 5) * 7;
                return (
                  <g key={i} transform={`translate(${x} -4)`}>
                  <g className="lb" style={{ "--a0": "-4deg", "--a1": "4deg", "--d": `${1.4 + (i % 3) * 0.25}s`, "--dl": `${-i * 0.17}s` } as CSSProperties}>
                    <line x1="0" y1="0" x2="0" y2={len} stroke="#EFE5CC" strokeWidth="0.4" />
                    {Array.from({ length: Math.floor(len / 3.2) }).map((__, k) => (
                      <circle key={k} cx="0" cy={2 + k * 3.2} r={k % 3 === 2 ? 1 : 1.35} fill={k % 4 === 3 ? "#E8B4BE" : "#FFFDF6"} />
                    ))}
                  </g>
                  </g>
                );
              })}
            </g>
          )}
        </g>
      );
    case "topi":
      return (
        <g>
          <path d="M-10.8 -6 C-11 -17 11 -17 10.8 -6 Z" fill={s.headColor ?? "#FBF8F0"} />
          <path d="M-10.8 -6 C-3 -8 3 -8 10.8 -6" stroke="#000" strokeOpacity="0.12" fill="none" />
          <g fill="#000" opacity="0.08">
            {[-6, -2, 2, 6].map((x) => (
              <circle key={x} cx={x} cy="-11" r="0.8" />
            ))}
          </g>
        </g>
      );
    case "shako":
      return (
        <g>
          <path d="M-10 -6 L-9 -27 L9 -27 L10 -6Z" fill={hc} />
          <rect x="-10" y="-9" width="20" height="3" fill="#D9B26C" />
          <rect x="-9.4" y="-24" width="18.8" height="2" fill="#D9B26C" />
          <path d="M-11 -6 C-4 -2 4 -2 11 -6 L11 -4 C4 0 -4 0 -11 -4Z" fill="#1d1414" />
          <path d="M0 -27 C-4 -34 -2 -40 2 -42 C4 -36 3 -31 1 -27Z" fill="#FFFFFF" />
          <circle cx="0" cy="-16" r="2.3" fill="#D9B26C" />
        </g>
      );
    case "dj":
      return (
        <g>
          <path d="M-11 -1 C-12 -16 -5 -20 1 -19.5 C8 -19 12 -14 11 -1 C9 -8 6 -11 0 -11 C-6 -11 -9 -8 -11 -1Z" fill={hair} />
          <path d="M-12 0 C-12 -22 12 -22 12 0" stroke="#222" strokeWidth="2" fill="none" />
          <rect x="-14.5" y="-3" width="5" height="8" rx="2" fill="#2c2c34" />
          <rect x="9.5" y="-3" width="5" height="8" rx="2" fill="#2c2c34" />
        </g>
      );
    case "bun":
      return (
        <g>
          {back && <circle cx="0" cy="2" r="7" fill="#1f1515" />}
          <path d="M-11 0 C-13 -18 -4 -21 1 -20 C9 -19 13 -12 11 1 C10 -6 6 -10 0 -10 C-6 -10 -9 -7 -11 0Z" fill="#1f1515" />
          <path d="M-11 0 C-13 10 -12 22 -9 30 L-6 30 C-9 20 -9 10 -8 2Z" fill="#1f1515" />
          <circle cx="-11" cy="5" r="1.6" fill="#D9B26C" />
          <circle cx="11" cy="5" r="1.6" fill="#D9B26C" />
          <path d="M0 -10 L0 -5" stroke="#D9B26C" strokeWidth="0.8" />
          <circle cx="0" cy="-4.2" r="1.3" fill="#D9B26C" />
        </g>
      );
    case "dupatta":
      return (
        <g>
          <path d="M-11 0 C-13 -18 -4 -21 1 -20 C9 -19 13 -12 11 1 C10 -6 6 -10 0 -10 C-6 -10 -9 -7 -11 0Z" fill="#1f1515" />
          <path
            d="M-14 4 C-16 -14 -8 -23 0 -23 C8 -23 16 -14 14 4 C17 18 19 34 21 50 L15 50 C13 34 12 18 9 3 C9 -6 5 -11 0 -11 C-5 -11 -9 -6 -9 3 C-12 18 -13 34 -15 50 L-21 50 C-19 34 -17 18 -14 4Z"
            fill={hc}
            opacity="0.92"
          />
          <path d="M-14 4 C-16 -14 -8 -23 0 -23 C8 -23 16 -14 14 4" stroke="#E7C98A" strokeWidth="1.3" fill="none" />
          {back && <path d="M-14 4 C-16 -14 -8 -23 0 -23 C8 -23 16 -14 14 4 C10 20 -10 20 -14 4Z" fill={hc} />}
        </g>
      );
    case "bald":
      return <path d="M-11 -1 C-11 -8 -8 -11 -6 -11 M11 -1 C11 -8 8 -11 6 -11" stroke={hair} strokeWidth="2" fill="none" />;
    default:
      return (
        <path
          d={back ? "M-11 2 C-12 -16 -5 -20 1 -19.5 C8 -19 12 -14 11 2 C8 8 -8 8 -11 2Z" : "M-11 -1 C-12 -16 -5 -20 1 -19.5 C8 -19 12 -14 11 -1 C9 -8 6 -11 0 -11 C-6 -11 -9 -8 -11 -1Z"}
          fill={hair}
        />
      );
  }
}

function Body({ s, skin }: { s: FigureSpec; skin: string }) {
  const top = s.top;
  const bottom = s.bottom ?? "#F3EDE0";
  const accent = s.accent ?? "#C8A66A";
  const woman = s.outfit === "anarkali" || s.outfit === "lehenga";
  const kurta =
    "M-8 -164 L8 -164 C14 -162 19 -160 20.5 -154 C21.5 -140 20 -120 19 -104 C21 -94 23 -80 24.5 -66 L-24.5 -66 C-23 -80 -21 -94 -19 -104 C-20 -120 -21.5 -140 -20.5 -154 C-19 -160 -14 -162 -8 -164Z";
  const jacket =
    "M-8 -164 L8 -164 C14 -162 19 -160 20.5 -154 C21.5 -140 20.5 -118 20 -98 L-20 -98 C-20.5 -118 -21.5 -140 -20.5 -154 C-19 -160 -14 -162 -8 -164Z";

  if (woman) {
    const skirt = "M-15 -124 L15 -124 C25 -92 34 -44 41 -3 C20 3 -20 3 -41 -3 C-34 -44 -25 -92 -15 -124Z";
    return (
      <g>
        <path d={skirt} fill={s.outfit === "lehenga" ? bottom : top} />
        <g stroke={accent} strokeWidth="0.8" opacity="0.6">
          {[-3, -1.5, 0, 1.5, 3].map((k) => (
            <line key={k} x1={k * 4} y1="-122" x2={k * 11} y2="-2" />
          ))}
        </g>
        <path d="M-41 -3 C-20 3 20 3 41 -3 L39 -13 C20 -8 -20 -8 -39 -13Z" fill={accent} />
        <path d="M-35 -32 C-18 -28 18 -28 35 -32 L34.5 -28 C18 -24 -18 -24 -34.5 -28Z" fill={accent} opacity="0.8" />
        <path d="M-17 -164 C-12 -167 12 -167 17 -164 C19 -158 18.5 -140 16 -124 L-16 -124 C-18.5 -140 -19 -158 -17 -164Z" fill={top} />
        <path d="M-7 -164 Q0 -152 7 -164" fill={skin} />
        <path d="M-9 -163 Q0 -146 9 -163" stroke={accent} strokeWidth="1.6" fill="none" />
        <rect x="-16" y="-128" width="32" height="4" fill={accent} />
        {/* dupatta across */}
        <path d="M-19 -160 L-11 -165 L24 -104 L36 -40 L30 -38 L16 -98Z" fill={s.headColor ?? accent} opacity="0.55" />
        <path d="M-19 -160 L16 -98 L30 -38" stroke={accent} strokeWidth="1" fill="none" opacity="0.8" />
      </g>
    );
  }

  const isJacket = s.outfit === "suit" || s.outfit === "band";
  return (
    <g>
      {/* legs */}
      {!s.seated && (
        <g>
          <path d="M-14 -70 L-11.5 -3 L-3.2 -3 L-1.5 -70Z" fill={s.outfit === "suit" ? top : bottom} />
          <path d="M14 -70 L11.5 -3 L3.2 -3 L1.5 -70Z" fill={s.outfit === "suit" ? top : bottom} />
          {s.outfit === "band" && (
            <g fill={accent}>
              <rect x="-10" y="-70" width="1.6" height="67" />
              <rect x="8.4" y="-70" width="1.6" height="67" />
            </g>
          )}
          <path d="M-14 -3 C-16 1.5 -1 2.5 -2 -1 L-3 -4Z" fill={s.outfit === "sherwani" ? "#D9B26C" : "#4a2c1c"} />
          <path d="M14 -3 C16 1.5 1 2.5 2 -1 L3 -4Z" fill={s.outfit === "sherwani" ? "#D9B26C" : "#4a2c1c"} />
        </g>
      )}
      {s.seated && (
        <g>
          <path d="M-37 -2 C-40 -15 -26 -24 -10 -24 L10 -24 C26 -24 40 -15 37 -2 C24 4 -24 4 -37 -2Z" fill={bottom} />
          <path d="M-37 -2 C-24 1 -8 0 0 -6 C8 0 24 1 37 -2" stroke="#000" strokeOpacity="0.12" fill="none" />
          <ellipse cx="-14" cy="-3" rx="7" ry="3" fill={skin} opacity="0.9" />
          <ellipse cx="14" cy="-3" rx="7" ry="3" fill={skin} opacity="0.9" />
        </g>
      )}
      <g transform={s.seated ? "translate(0 70)" : undefined}>
        <path d={isJacket ? jacket : kurta} fill={top} />
        <path d={isJacket ? jacket : kurta} fill="url(#fg-shade)" />
        {s.outfit === "suit" && (
          <g>
            <path d="M-7 -164 L0 -128 L7 -164Z" fill="#F7F4EE" />
            <path d="M-2 -158 L0 -150 L2 -158 L0 -162Z" fill={accent} />
            <path d="M-8 -164 L-2 -126 L-10 -146Z M8 -164 L2 -126 L10 -146Z" fill="#000" opacity="0.18" />
            <path d="M11 -140 l6 0 l-1 3 l-5 0z" fill={accent} />
          </g>
        )}
        {s.outfit === "band" && (
          <g>
            {[-150, -142, -134, -126, -118, -110].map((y) => (
              <path key={y} d={`M-12 ${y} H12`} stroke={accent} strokeWidth="1.6" />
            ))}
            <path d="M0 -163 V-98" stroke={accent} strokeWidth="1.2" />
            <path d="M-22 -158 C-18 -163 -12 -164 -9 -162 L-12 -154 C-16 -156 -20 -156 -22 -154Z" fill={accent} />
            <path d="M22 -158 C18 -163 12 -164 9 -162 L12 -154 C16 -156 20 -156 22 -154Z" fill={accent} />
          </g>
        )}
        {(s.outfit === "kurta" || s.outfit === "sadri" || s.outfit === "sherwani") && (
          <g>
            <path d="M0 -164 V-122" stroke={s.outfit === "sherwani" ? accent : "#000"} strokeOpacity={s.outfit === "sherwani" ? 1 : 0.15} strokeWidth={s.outfit === "sherwani" ? 3 : 1} />
            {[-156, -148, -140, -132].map((y) => (
              <circle key={y} cx="0" cy={y} r="1.2" fill={s.outfit === "sherwani" ? "#FFF6E2" : accent} />
            ))}
            <path d="M-24.5 -66 L24.5 -66 L24 -71 L-24 -71Z" fill={accent} opacity={s.outfit === "sherwani" ? 0.95 : 0.5} />
            <path d="M-8 -164 C-4 -160 4 -160 8 -164 L7 -168 L-7 -168Z" fill={s.outfit === "sherwani" ? accent : top} />
          </g>
        )}
        {s.outfit === "sherwani" && (
          <g fill={accent} opacity="0.55">
            {[
              [-12, -146],
              [12, -146],
              [-12, -126],
              [12, -126],
              [-14, -106],
              [14, -106],
              [-16, -86],
              [16, -86],
            ].map(([x, y], i) => (
              <path key={i} d={`M${x} ${y - 2.4} L${x + 1.6} ${y} L${x} ${y + 2.4} L${x - 1.6} ${y}Z`} />
            ))}
          </g>
        )}
        {s.outfit === "sadri" && (
          <g>
            <path d="M-7 -164 C-14 -162 -18 -159 -18 -152 L-18 -108 L-2 -108 L-2 -150Z" fill={accent} />
            <path d="M7 -164 C14 -162 18 -159 18 -152 L18 -108 L2 -108 L2 -150Z" fill={accent} />
            <path d="M-12 -132 h6" stroke="#fff" strokeOpacity="0.4" />
          </g>
        )}
      </g>
    </g>
  );
}

function PropArt({ prop }: { prop: Prop }) {
  if (prop === "dhol")
    return (
      <g>
        <path d="M-20 -160 L22 -110" stroke="#7a2d2d" strokeWidth="2.4" />
        <path d="M-25 -129 L25 -129 C28 -121 28 -103 25 -95 L-25 -95 C-28 -103 -28 -121 -25 -129Z" fill="#9a5326" />
        <path d="M-25 -129 L25 -129 C28 -121 28 -103 25 -95 L-25 -95 C-28 -103 -28 -121 -25 -129Z" fill="url(#fg-shadeV)" />
        <path d="M-22 -128 L-14 -96 L-6 -128 L2 -96 L10 -128 L18 -96 L24 -124" stroke="#E7C98A" strokeWidth="0.9" fill="none" />
        <ellipse cx="-25" cy="-112" rx="4.5" ry="17" fill="#F3E6C8" stroke="#6b3d1f" />
        <ellipse cx="25" cy="-112" rx="4.5" ry="17" fill="#F3E6C8" stroke="#6b3d1f" />
      </g>
    );
  if (prop === "trumpet")
    return (
      <g>
        <path d="M-3 -167 L-32 -146" stroke="#E2BF6E" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-30 -152 L-42 -140 L-30 -138Z" fill="#E2BF6E" />
        <path d="M-30 -152 L-42 -140" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" />
        <rect x="-18" y="-160" width="6" height="3" fill="#C9A24F" transform="rotate(-36 -15 -158)" />
      </g>
    );
  if (prop === "roshni")
    return (
      <g>
        <path d="M0 -203 V-292" stroke="#C9A24F" strokeWidth="2.4" />
        <path d="M-10 -203 H10" stroke="#C9A24F" strokeWidth="3" />
        {[
          { y: -230, w: 28, n: 5 },
          { y: -254, w: 21, n: 4 },
          { y: -276, w: 13, n: 3 },
        ].map((t) => (
          <g key={t.y}>
            <path d={`M${-t.w} ${t.y} Q0 ${t.y + 7} ${t.w} ${t.y}`} stroke="#C9A24F" strokeWidth="1.6" fill="none" />
            {Array.from({ length: t.n }).map((_, i) => {
              const x = -t.w + (2 * t.w * i) / (t.n - 1);
              return (
                <g key={i} className="twinkle" style={{ animationDelay: `${-(i + t.n) * 0.31}s` }}>
                  <circle cx={x} cy={t.y - 4} r="9" fill="#FFE2A0" opacity="0.28" />
                  <circle cx={x} cy={t.y - 4} r="3" fill="#FFF8E4" />
                </g>
              );
            })}
          </g>
        ))}
        <circle cx="0" cy="-296" r="4" fill="#FFF8E4" />
        <circle cx="0" cy="-296" r="12" fill="#FFE2A0" opacity="0.3" />
      </g>
    );
  if (prop === "thaal")
    return (
      <g>
        <ellipse cx="0" cy="-138" rx="22" ry="5" fill="#D9B26C" />
        <ellipse cx="0" cy="-140" rx="17" ry="3.4" fill="#B23A55" />
        {[-10, -4, 3, 9].map((x) => (
          <circle key={x} cx={x} cy="-142" r="2.8" fill={x % 2 ? "#F2C14E" : "#E8B4BE"} />
        ))}
      </g>
    );
  return null;
}

export default function Figure({
  s,
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  className,
  style,
}: {
  s: FigureSpec;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const skin = s.skin ?? "#C58C66";
  const d = s.d ?? 1;
  const dl = s.dl ?? 0;
  const back = s.view === "back";
  const woman = s.outfit === "anarkali" || s.outfit === "lehenga";
  const sleeve = s.outfit === "sadri" || s.outfit === "sherwani" || s.outfit === "kurta" ? s.top : s.top;
  const cuff = s.accent ?? "#C8A66A";
  const hl = s.hl ?? [
    [-24, -100],
    [-24, -100],
  ];
  const hr = s.hr ?? [
    [24, -100],
    [24, -100],
  ];
  const sy = s.seated ? 70 : 0;
  const shift = (t: [P, P]): [P, P] => [
    [t[0][0], t[0][1] - sy],
    [t[1][0], t[1][1] - sy],
  ];
  const bobStyle = {
    "--d": `${d / (s.bob && s.bob > 3 ? 2 : 1)}s`,
    "--dl": `${dl}s`,
    "--b": `${-(s.bob ?? 0)}px`,
    "--r0": `${-(s.sway ?? 0)}deg`,
    "--r1": `${s.sway ?? 0}deg`,
  } as CSSProperties;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} className={className} style={style}>
      <ellipse cx="0" cy="1" rx={s.seated ? 42 : 24} ry="4.5" fill="#000" opacity="0.28" />
      <g className={s.bob || s.sway ? "bob" : undefined} style={bobStyle}>
        <Body s={s} skin={skin} />
        <g transform={sy ? `translate(0 ${sy})` : undefined}>
          {s.prop === "dhol" && <PropArt prop="dhol" />}
          {/* neck + head */}
          <rect x="-4" y="-168" width="8" height="9" fill={skin} />
          <rect x="-4" y="-168" width="8" height="9" fill="#000" opacity="0.15" />
          <g transform="translate(0 -179)">
            <ellipse cx="-10.6" cy="1" rx="2" ry="3" fill={skin} />
            <ellipse cx="10.6" cy="1" rx="2" ry="3" fill={skin} />
            <ellipse cx="0" cy="0" rx="10.6" ry="12.8" fill={skin} />
            {!back && <ellipse cx="-3" cy="-3" rx="5" ry="6" fill="#fff" opacity="0.07" />}
            {back && <ellipse cx="0" cy="0" rx="10.6" ry="12.8" fill="#000" opacity="0.05" />}
            {s.beard && !back && (
              <path
                d="M-10 1 C-10 12 -5 16.5 0 16.5 C5 16.5 10 12 10 1 C7 6.5 4 8 0 8 C-4 8 -7 6.5 -10 1Z M-4 5.5 Q0 3.5 4 5.5 Q0 6.8 -4 5.5Z"
                fill={s.grey ? "#e9e5de" : "#2a1c1c"}
              />
            )}
            <HeadGear s={s} />
          </g>
          {!back && !woman && s.outfit !== "suit" && s.outfit !== "band" && null}
          <Arm side={1} targets={shift(hl)} sleeve={sleeve} cuff={cuff} skin={skin} d={d} dl={dl} bare={woman} stick={s.prop === "dhol"} />
          <Arm side={-1} targets={shift(hr)} sleeve={sleeve} cuff={cuff} skin={skin} d={d} dl={dl + (s.prop === "dhol" ? d / 2 : 0)} bare={woman} stick={s.prop === "dhol"} />
          {s.prop && s.prop !== "dhol" && <PropArt prop={s.prop} />}
        </g>
      </g>
    </g>
  );
}

/** Shared gradients — render once inside every SVG that uses <Figure/>. */
export function FigureDefs() {
  return (
    <defs>
      <linearGradient id="fg-shade" x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.18" />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0.08" />
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id="fg-shadeV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
        <stop offset="1" stopColor="#000" stopOpacity="0.3" />
      </linearGradient>
    </defs>
  );
}
