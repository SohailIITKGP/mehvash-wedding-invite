"use client";

import { useMemo, useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { useNear } from "@/lib/useNear";
import { petal, r2 } from "@/lib/svg";
import { Petals, paisleyPath } from "./ornaments";
import { wedding } from "@/lib/wedding";
import { TypewriterText, typewriterChars } from "./TypewriterText";


type Stroke = { d: string; t?: string; w?: number; stage: number };
type Dot = { x: number; y: number; r: number; stage: number };

const C = 200;

/** Procedurally builds an intricate, original henna mandala. */
function buildMandala() {
  const strokes: Stroke[] = [];
  const dots: Dot[] = [];
  const rot = (a: number) => `rotate(${r2(a)} ${C} ${C})`;
  const circle = (r: number) => `M${C - r} ${C}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
  const at = (r: number) => `translate(${C} ${C - r})`;

  // 0 — centre flower
  strokes.push({ d: circle(7), stage: 0, w: 1.6 });
  for (let i = 0; i < 8; i++) strokes.push({ d: petal(22, 8), t: `${rot(i * 45)} translate(${C} ${C - 7})`, stage: 0 });
  for (let i = 0; i < 8; i++) strokes.push({ d: petal(12, 4), t: `${rot(i * 45 + 22.5)} translate(${C} ${C - 7})`, stage: 0, w: 1 });
  // 1 — double ring + dots
  strokes.push({ d: circle(34), stage: 1 });
  strokes.push({ d: circle(39), stage: 1, w: 0.9 });
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    dots.push({ x: C + Math.cos(a) * 45, y: C + Math.sin(a) * 45, r: 1.8, stage: 1 });
  }
  // 2 — twelve petals with veins
  for (let i = 0; i < 12; i++) {
    strokes.push({ d: petal(38, 14), t: `${rot(i * 30)} ${at(50).replace("translate", "translate")}`, stage: 2 });
    strokes.push({ d: "M0 -4 V-28 M0 -14 l-5 -6 M0 -14 l5 -6 M0 -22 l-3.5 -4 M0 -22 l3.5 -4", t: `${rot(i * 30)} ${at(50)}`, stage: 2, w: 0.9 });
    dots.push({ x: C + Math.cos(((i * 30 + 15 - 90) * Math.PI) / 180) * 70, y: C + Math.sin(((i * 30 + 15 - 90) * Math.PI) / 180) * 70, r: 2.2, stage: 2 });
  }
  // 3 — scallop ring
  strokes.push({ d: circle(90), stage: 3 });
  for (let i = 0; i < 24; i++) {
    const a1 = (i / 24) * Math.PI * 2;
    const a2 = ((i + 1) / 24) * Math.PI * 2;
    const p1 = [C + Math.cos(a1) * 90, C + Math.sin(a1) * 90];
    const p2 = [C + Math.cos(a2) * 90, C + Math.sin(a2) * 90];
    strokes.push({ d: `M${r2(p1[0])} ${r2(p1[1])}A11.8 11.8 0 0 1 ${r2(p2[0])} ${r2(p2[1])}`, stage: 3 });
    const am = (a1 + a2) / 2;
    dots.push({ x: C + Math.cos(am) * 98, y: C + Math.sin(am) * 98, r: 1.4, stage: 3 });
  }
  // 4 — paisleys (keri) with inner swirl
  for (let i = 0; i < 12; i++) {
    strokes.push({ d: paisleyPath, t: `${rot(i * 30 + 15)} translate(${C} ${C - 104}) rotate(180) scale(0.62)`, stage: 4, w: 2 });
    strokes.push({ d: petal(26, 7), t: `${rot(i * 30)} ${at(108)}`, stage: 4, w: 1 });
  }
  // 5 — banded rings
  strokes.push({ d: circle(142), stage: 5 });
  strokes.push({ d: circle(147), stage: 5, w: 0.8 });
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    strokes.push({
      d: `M${r2(C + Math.cos(a) * 142)} ${r2(C + Math.sin(a) * 142)}L${r2(C + Math.cos(a) * 147)} ${r2(C + Math.sin(a) * 147)}`,
      stage: 5,
      w: 0.8,
    });
  }
  // 6 — outer lotus petals with inner petals
  for (let i = 0; i < 16; i++) {
    strokes.push({ d: petal(42, 17, 0.5), t: `${rot(i * 22.5)} ${at(149)}`, stage: 6, w: 1.5 });
    strokes.push({ d: petal(28, 9, 0.5), t: `${rot(i * 22.5)} ${at(152)}`, stage: 6, w: 1 });
    strokes.push({ d: "M0 0 V-18", t: `${rot(i * 22.5)} ${at(154)}`, stage: 6, w: 0.8 });
    dots.push({
      x: C + Math.cos(((i * 22.5 + 11.25 - 90) * Math.PI) / 180) * 168,
      y: C + Math.sin(((i * 22.5 + 11.25 - 90) * Math.PI) / 180) * 168,
      r: 2.4,
      stage: 6,
    });
  }
  // 7 — outer dot fringe
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    dots.push({ x: C + Math.cos(a) * 196, y: C + Math.sin(a) * 196, r: i % 2 ? 1.3 : 2, stage: 7 });
  }
  // filled (shaded) areas, like real henna: they "soak in" after the outline is drawn
  const fills: Stroke[] = [];
  fills.push({ d: circle(7), stage: 0 });
  for (let i = 0; i < 8; i++) fills.push({ d: petal(12, 4), t: `${rot(i * 45 + 22.5)} translate(${C} ${C - 7})`, stage: 0 });
  for (let i = 0; i < 12; i++) fills.push({ d: petal(14, 5), t: `${rot(i * 30 + 15)} ${at(58)}`, stage: 2 });
  for (let i = 0; i < 24; i++) {
    const a1 = (i / 24) * Math.PI * 2;
    const a2 = ((i + 1) / 24) * Math.PI * 2;
    const p1 = [C + Math.cos(a1) * 90, C + Math.sin(a1) * 90];
    const p2 = [C + Math.cos(a2) * 90, C + Math.sin(a2) * 90];
    if (i % 2 === 0) fills.push({ d: `M${r2(p1[0])} ${r2(p1[1])}A11.8 11.8 0 0 1 ${r2(p2[0])} ${r2(p2[1])}Z`, stage: 3 });
  }
  for (let i = 0; i < 16; i++) fills.push({ d: petal(28, 9, 0.5), t: `${rot(i * 22.5)} ${at(152)}`, stage: 6 });
  // fine detailing: teardrop ring + criss-cross "jaal" between the banded rings
  for (let i = 0; i < 20; i++) strokes.push({ d: petal(7, 2.6), t: `${rot(i * 18 + 9)} ${at(41)}`, stage: 1, w: 0.8 });
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const b = ((i + 1) / 48) * Math.PI * 2;
    const P = (r: number, t: number) => `${r2(C + Math.cos(t) * r)} ${r2(C + Math.sin(t) * r)}`;
    strokes.push({ d: `M${P(134, a)}L${P(141, b)}M${P(141, a)}L${P(134, b)}`, stage: 5, w: 0.55 });
  }
  strokes.push({ d: circle(133), stage: 5, w: 0.8 });
  return { strokes, dots, fills };
}

/** A trailing henna vine with leaves and curls (for the corners). */
function Vine({ className, flip = false }: { className?: string; flip?: boolean }) {
  const leaves = [
    [60, 70, -30],
    [110, 128, 20],
    [160, 170, -40],
    [220, 230, 10],
    [270, 286, -30],
  ];
  return (
    <svg viewBox="0 0 320 340" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <g fill="none" stroke="#7E5A2E" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        <path className="mh-vine" pathLength={1} d="M0 10 C60 40 40 100 100 120 C160 140 140 200 200 220 C250 236 260 290 316 330" />
        <path className="mh-vine" pathLength={1} d="M100 120 C120 100 140 104 138 120 C136 132 122 130 124 122" />
        <path className="mh-vine" pathLength={1} d="M200 220 C182 200 186 184 200 186 C212 188 208 200 202 198" />
        {leaves.map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path className="mh-vine" pathLength={1} d="M0 0 C10 -14 30 -16 40 -6 C30 4 12 8 0 0Z M0 0 L34 -7" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function Bunting() {
  const colors = ["#D4A1A6", "#FBF5EA", "#C8A66A", "#A3AE8B", "#66763F"];
  const n = 18;
  return (
    <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[70px] w-full md:h-[100px]" aria-hidden="true">
      <path d="M0 6 Q600 50 1200 6" stroke="#C8A66A" strokeWidth="2" fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const x = (i + 0.5) * (1200 / n);
        const t = (i + 0.5) / n;
        const y = 6 + 44 * 4 * t * (1 - t) * 0.5 * 2 * 0.5;
        const w = 1200 / n / 2 - 4;
        return (
          <g key={i}>
            <path d={`M${x - w} ${y} L${x + w} ${y} L${x + w} ${y + 34} Q${x} ${y + 64} ${x - w} ${y + 34}Z`} fill={colors[i % colors.length]} />
            <path d={`M${x - w} ${y + 30} Q${x} ${y + 58} ${x + w} ${y + 30}`} stroke="#C8A66A" strokeWidth="2" fill="none" />
            <circle cx={x} cy={y + 52} r="3.5" fill="#C8A66A" />
          </g>
        );
      })}
    </svg>
  );
}

function Bolster({ className, color, style }: { className?: string; color: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 260 90" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`bol${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect x="20" y="8" width="220" height="74" rx="37" fill={color} />
      <rect x="20" y="8" width="220" height="74" rx="37" fill={`url(#bol${color.slice(1)})`} />
      {[60, 130, 200].map((x) => (
        <rect key={x} x={x - 4} y="8" width="8" height="74" fill="#C8A66A" opacity="0.85" />
      ))}
      <ellipse cx="24" cy="45" rx="12" ry="36" fill="#C8A66A" />
      <ellipse cx="236" cy="45" rx="12" ry="36" fill="#C8A66A" />
      <path d="M8 45 L0 70 M236 45 L250 72" stroke="#C8A66A" strokeWidth="3" />
    </svg>
  );
}

function Drape({ side }: { side: "l" | "r" }) {
  const id = `mh-dr-${side}`;
  return (
    <svg viewBox="0 0 220 900" preserveAspectRatio="none" className={`mh-drape pointer-events-none absolute top-0 h-full w-[22vw] max-w-[220px] ${side === "l" ? "left-0" : "right-0 -scale-x-100"}`} aria-hidden="true">
      <defs>
        {/* silk folds: alternating light and shadow bands */}
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#4E5C30" />
          <stop offset="0.18" stopColor="#7C8B57" />
          <stop offset="0.32" stopColor="#5E6E39" />
          <stop offset="0.5" stopColor="#8D9B72" />
          <stop offset="0.66" stopColor="#66763F" />
          <stop offset="0.85" stopColor="#97A47A" />
          <stop offset="1" stopColor="#7C8B57" />
        </linearGradient>
        <linearGradient id={`${id}-sheer`} x1="0" x2="1">
          <stop offset="0" stopColor="#FBF5EA" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FBF5EA" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FBF5EA" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* ivory sheer behind */}
      <path d="M0 0 H220 C190 160 170 320 196 520 C214 680 180 820 160 900 H0Z" fill={`url(#${id}-sheer)`} />
      {/* main silk panel, gathered at the tie-back */}
      <path d="M0 0 H170 C130 140 96 250 108 330 C150 420 140 640 112 900 H0Z" fill={`url(#${id})`} />
      {/* gota-patti border */}
      <path d="M170 0 C130 140 96 250 108 330 C150 420 140 640 112 900" stroke="#D8BC86" strokeWidth="6" fill="none" />
      <path d="M163 0 C124 140 90 250 101 330 C142 420 132 640 105 900" stroke="#F3E1AE" strokeWidth="1.2" strokeDasharray="3 5" fill="none" />
      {/* tie-back rope with a flower cluster */}
      <path d="M0 322 C40 300 84 312 110 332" stroke="#C8A66A" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M0 322 C40 300 84 312 110 332" stroke="#F3E1AE" strokeWidth="1.4" strokeDasharray="2 4" fill="none" />
      {[
        [104, 330, 13, "#E8A23A"],
        [118, 318, 10, "#F4D06A"],
        [96, 346, 10, "#D4A1A6"],
        [120, 342, 8, "#FFFDF6"],
      ].map(([x, y, r, c], k) => (
        <circle key={k} cx={x as number} cy={y as number} r={r as number} fill={c as string} />
      ))}
      <path d="M108 352 v40 M114 350 v30" stroke="#C8A66A" strokeWidth="1.5" />
      <circle cx="108" cy="396" r="4" fill="#C8A66A" />
      <circle cx="114" cy="384" r="3.4" fill="#E8A23A" />
    </svg>
  );
}

export default function Mehendi() {
  const root = useRef<HTMLElement>(null);
  const { strokes, dots, fills } = useMemo(buildMandala, []);
  const ev = wedding.events.find((e) => e.id === "mehendi")!;
  const near = useNear(root);

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".mh-vine"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q(".mh-title, .mh-meta"), { y: 10 });
      typewriterChars(tl, q(".mh-title .typewriter-char"), 0, 0.12);
      gsap.set(q(".mh-f"), { opacity: 0 });
      gsap.set(q(".mh-disc"), { scale: 0.9, opacity: 0 });
      gsap.set(q(".mh-drape"), { yPercent: -18, opacity: 0 });
      gsap.set(q(".mh-bolster"), { yPercent: 60, opacity: 0 });

      tl.to(q(".mh-drape"), { yPercent: 0, opacity: 1, duration: 1.6, ease: "power3.out", stagger: 0.12 }, 0)
        .to(q(".mh-disc"), { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }, 0.2)
        .to(q(".mh-bolster"), { yPercent: 0, opacity: 1, duration: 1.4, ease: "power3.out", stagger: 0.15 }, 0.5);
      // the henna draws itself, ring by ring
      for (let s = 0; s <= 7; s++) {
        const st = q(`.mh-s${s}`);
        const dt = q(`.mh-d${s}`);
        const at = 0.9 + s * 0.5;
        if (st.length) tl.to(st, { strokeDashoffset: 0, duration: 0.9, stagger: 0.012, ease: "power1.inOut" }, at);
        const ft = q(`.mh-f${s}`);
        if (ft.length) tl.to(ft, { opacity: 0.88, duration: 0.9, stagger: 0.01, ease: "sine.inOut" }, at + 0.55);
        if (dt.length) tl.fromTo(dt, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.008, transformOrigin: "50% 50%" }, at + 0.35);
      }
      tl.to(q(".mh-vine"), { strokeDashoffset: 0, duration: 2.6, ease: "power1.inOut" }, 1.2)
        .fromTo(q(".mh-art"), { rotate: -8 }, { rotate: 0, duration: 5, ease: "power2.out" }, 0.6)
        .to(q(".mh-title"), { y: 0, duration: 0.6, ease: "power2.out" }, 0)
        .to(q(".mh-meta"), { y: 0, duration: 0.6, stagger: 0.05, ease: "power2.out" }, 0.05);
    },
    { threshold: 0.25, ready: near },
  );

  return (
    <section
      id="mehendi"
      ref={root}
      className="relative overflow-hidden pb-24 pt-28 md:pb-28 md:pt-36"
      style={{ background: "radial-gradient(80% 60% at 50% 42%, #FBF5EA 0%, #EEF0E1 45%, #D9DFC4 80%, #C6CFAA 100%)" }}
      aria-label="मेहंदी"
    >
      <div className="fade-top" style={{ "--c": "#F4E9D6", "--h": "70px" } as React.CSSProperties} />
      <div className="fade-bottom" style={{ "--c": "#fbf5ea", "--h": "80px" } as React.CSSProperties} />
      <Bunting />
      <Drape side="l" />
      <Drape side="r" />
      <Vine className="absolute left-[8vw] top-[22%] w-[30vw] max-w-[260px] opacity-60" />
      <Vine className="absolute bottom-[10%] right-[8vw] w-[30vw] max-w-[260px] rotate-180 opacity-60" flip />

      <div className="relative z-[2] flex flex-col items-center px-4">
        <div className="mh-disc relative aspect-square w-[min(78vw,58svh,500px)]">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at 45% 40%, #FFFBF2 0%, #F7EEDC 60%, #EBDDBE 100%)",
              boxShadow: "0 30px 70px -28px rgba(60,70,30,0.55), 0 0 0 6px rgba(200,166,106,0.5), 0 0 0 12px rgba(255,251,242,0.6)",
            }}
          />
          <svg viewBox="-6 -6 412 412" className="mh-art absolute inset-[3%] h-[94%] w-[94%]" role="img" aria-label="मेहंदी की नक्काशी">
            {near && (
              <>
            <g fill="none" stroke="#7A3417" strokeLinecap="round" strokeLinejoin="round">
              {strokes.map((s, i) => (
                <path key={i} className={`mh-stroke mh-s${s.stage} draw`} pathLength={1} d={s.d} transform={s.t} strokeWidth={s.w ?? 1.3} />
              ))}
            </g>
            <g fill="#7A2E14">
              {fills.map((f, i) => (
                <path key={i} className={`mh-f mh-f${f.stage}`} d={f.d} transform={f.t} opacity="0.88" />
              ))}
            </g>
            <g fill="#8A3B1E">
              {dots.map((d, i) => (
                <circle key={i} className={`mh-d${d.stage}`} cx={r2(d.x)} cy={r2(d.y)} r={d.r} />
              ))}
            </g>
              </>
            )}
          </svg>
        </div>
        <div className="mt-8 text-center">
          <h2 className="mh-title font-display text-[clamp(2.8rem,11vw,4.6rem)] leading-[1.15] text-[#4E5C30]"><TypewriterText text="मेहंदी" /></h2>
          <p className="mh-meta mt-2 font-serif text-[clamp(1.15rem,4.4vw,1.5rem)] text-ink">{ev.date}</p>
          <p className="mh-meta mt-1 font-serif text-[clamp(1.02rem,4vw,1.25rem)] text-[#7E5A2E]">
            {ev.day} | {ev.time}
          </p>
        </div>
      </div>

      <Bolster className="mh-bolster absolute -left-10 bottom-3 w-[40vw] max-w-[260px]" color="#D4A1A6" />
      <Bolster className="mh-bolster absolute -right-10 bottom-1 w-[40vw] max-w-[260px]" color="#66763F" />
      <Petals count={8} colors={["#E8B4BE", "#D8BC86", "#FBF5EA"]} seed={9} />
    </section>
  );
}
