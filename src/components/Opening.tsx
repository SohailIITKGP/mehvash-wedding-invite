"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { useMusic } from "./Music";
import { applyCam, type Cam } from "@/lib/camera";
import { archPath, sagPoints, seeded } from "@/lib/svg";
import { wedding } from "@/lib/wedding";
import { TypewriterText, useTypewriterSequence } from "./TypewriterText";

/* World: 1000 wide; the venue entrance stands on y = 1000. */
const ARCH = { x: 320, w: 360, top: 250, spring: 520 };
const REST: Cam = { cx: 500, W: 780, b: 1010 };
const PUSH: Cam = { cx: 500, W: 150, b: 905 };

/**
 * A hanging strand of flowers. Beads are drawn as round-capped dashes along one
 * line per colour (a dot every 13 units), so a strand is ~8 nodes instead of ~56:
 * the same look at a fraction of the DOM/hydration cost.
 */
function Strand({ x, y0, len, colors, i }: { x: number; y0: number; len: number; colors: string[]; i: number }) {
  const n = Math.floor(len / 13);
  const L = n * 13;
  const period = colors.length * 13;
  return (
    <g transform={`translate(${x} ${y0})`}>
      <g className="strand" style={{ animationDelay: `${-((i * 0.37) % 4.5)}s`, animationDuration: `${4 + (i % 3) * 0.6}s` }}>
        <line x1="0" y1="0" x2="0" y2={len} stroke="#d9c9a0" strokeWidth="0.6" opacity="0.6" />
        {colors.map((c, ci) => {
          // bead k gets colour (k + i) % n → bead positions for this colour: k ≡ ci - i (mod n)
          const first = (((ci - i) % colors.length) + colors.length) % colors.length;
          return (
            <line
              key={ci}
              x1="0"
              y1={6 + first * 13}
              x2="0"
              y2={L + 6}
              stroke={c}
              strokeWidth={ci % 2 ? 8 : 9.4}
              strokeLinecap="round"
              strokeDasharray={`0.01 ${period - 0.01}`}
            />
          );
        })}
        {/* a slightly larger blossom every fifth bead */}
        <line x1="0" y1={4 * 13 + 6} x2="0" y2={L + 6} stroke={colors[(i + 1) % colors.length] === "#FFFDF6" ? "#F3C9D2" : colors[(i + 1) % colors.length]} strokeWidth="12" strokeLinecap="round" strokeDasharray={`0.01 ${65 - 0.01}`} opacity="0.95" />
        <line x1="0" y1={4 * 13 + 6} x2="0" y2={L + 6} stroke="#FFF6E2" strokeWidth="4" strokeLinecap="round" strokeDasharray={`0.01 ${65 - 0.01}`} />
      </g>
    </g>
  );
}

function OpeningArt() {
  const rnd = seeded(1227);
  const bokeh = Array.from({ length: 34 }, () => [rnd() * 1400 - 200, -700 + rnd() * 1500, 8 + rnd() * 30]);
  const { x, w, top, spring } = ARCH;
  const arch = archPath(w, 1000 - top, spring - top, 9);
  const half = w / 2;
  return (
    <>
      <defs>
        <linearGradient id="op-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f0714" />
          <stop offset="0.6" stopColor="#2b1530" />
          <stop offset="1" stopColor="#4a2342" />
        </linearGradient>
        <radialGradient id="op-bokeh">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="op-court" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b3044" />
          <stop offset="0.55" stopColor="#d79a62" />
          <stop offset="1" stopColor="#ffe2a8" />
        </linearGradient>
        <radialGradient id="op-halo" cx="0.5" cy="0.6" r="0.5">
          <stop offset="0" stopColor="#FFE6B0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE6B0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="op-door">
          <path d={arch} transform={`translate(${x} ${top})`} />
        </clipPath>
      </defs>

      <rect x="-1500" y="-2000" width="4000" height="3200" fill="url(#op-sky)" />
      <g opacity="0.8">
        {bokeh.map(([bx, by, r], i) => (
          <circle key={i} cx={bx} cy={by} r={r} fill="url(#op-bokeh)" className="twinkle" style={{ animationDelay: `${(i * 0.33) % 2.6}s` }} />
        ))}
      </g>

      {/* facade */}
      <rect x="-1500" y="180" width="4000" height="900" fill="#3a1b36" />
      <rect x="-1500" y="168" width="4000" height="14" fill="#5a2f4a" />
      {/* side jharokhas */}
      {[-260, 90, 790, 1140].map((jx) => (
        <g key={jx}>
          <path d={archPath(70, 120, 60, 5)} transform={`translate(${jx} 330)`} fill="#FFC977" className="op-win" opacity="0.35" />
          <path d={archPath(70, 120, 60, 5)} transform={`translate(${jx} 330)`} fill="none" stroke="#C9A35E" strokeWidth="3" />
          <path d={`M${jx - 12} 452 h94 l-12 16 h-70z`} fill="#5a2f4a" />
          <path d={archPath(70, 160, 60, 5)} transform={`translate(${jx} 560)`} fill="#FFC977" className="op-win" opacity="0.3" />
        </g>
      ))}

      {/* courtyard seen through the entrance (dark until lit) */}
      <g clipPath="url(#op-door)">
        <rect x={x} y={top} width={w} height={1000 - top} fill="url(#op-court)" />
        <rect className="op-court-dim" x={x} y={top} width={w} height={1000 - top} fill="#1a0b1a" opacity="0.82" />
        <circle className="op-court-halo" cx="500" cy="760" r="260" fill="url(#op-halo)" opacity="0" />
        {/* curtains of flower strands, parting from the centre */}
        <g className="op-curtain-l">
          {Array.from({ length: 15 }).map((_, i) => (
            <Strand key={i} i={i} x={x + 6 + i * (half / 15)} y0={top + 20} len={740 - Math.abs(7 - i) * 4} colors={["#FFFDF6", "#F3C9D2", "#FFFDF6", "#E8A23A", "#FFFDF6", "#E8B4BE"]} />
          ))}
        </g>
        <g className="op-curtain-r">
          {Array.from({ length: 15 }).map((_, i) => (
            <Strand key={i} i={i + 15} x={x + half + 6 + i * (half / 15)} y0={top + 20} len={740 - Math.abs(7 - i) * 4} colors={["#FFFDF6", "#E8B4BE", "#FFFDF6", "#F4D06A", "#FFFDF6", "#F3C9D2"]} />
          ))}
        </g>
      </g>

      {/* arch frame */}
      <path d={arch} transform={`translate(${x} ${top})`} fill="none" stroke="#EAD7B3" strokeWidth="22" />
      <path d={arch} transform={`translate(${x} ${top})`} fill="none" stroke="#B8925A" strokeWidth="4" />
      <path
        className="op-outline"
        d={arch}
        transform={`translate(${x} ${top})`}
        fill="none"
        stroke="#FFE2A8"
        strokeWidth="6"
        strokeDasharray="0.1 15"
        strokeLinecap="round"
        opacity="0.25"
      />
      {/* pillars */}
      {[x - 46, x + w + 6].map((px) => (
        <g key={px}>
          <rect x={px} y={top + 60} width="40" height={1000 - top - 60} fill="#EAD7B3" />
          <rect x={px + 7} y={top + 80} width="26" height={1000 - top - 100} fill="#d9c39c" />
          <path d={`M${px - 8} ${top + 60} h56 l-6 -18 h-44z`} fill="#EAD7B3" />
          <circle cx={px + 20} cy={top + 28} r="15" fill="#EAD7B3" />
        </g>
      ))}
      {/* fabric drapes on both sides */}
      <path d={`M${x - 70} ${top - 10} C${x - 10} ${top + 120} ${x - 40} ${top + 420} ${x - 20} 1000 L${x - 110} 1000 C${x - 120} ${top + 400} ${x - 90} ${top + 120} ${x - 70} ${top - 10}Z`} fill="#A65E6C" />
      <path d={`M${x + w + 70} ${top - 10} C${x + w + 10} ${top + 120} ${x + w + 40} ${top + 420} ${x + w + 20} 1000 L${x + w + 110} 1000 C${x + w + 120} ${top + 400} ${x + w + 90} ${top + 120} ${x + w + 70} ${top - 10}Z`} fill="#A65E6C" />
      <path d={`M${x - 70} ${top} C${x - 40} ${top + 160} ${x - 60} ${top + 400} ${x - 50} 1000`} stroke="#c98694" strokeWidth="3" fill="none" opacity="0.6" />
      <path d={`M${x + w + 70} ${top} C${x + w + 40} ${top + 160} ${x + w + 60} ${top + 400} ${x + w + 50} 1000`} stroke="#c98694" strokeWidth="3" fill="none" opacity="0.6" />
      {/* toran of marigold above */}
      {(() => {
        const pts = sagPoints(x - 110, top - 14, x + w + 110, top - 14, 50, 26);
        return pts.map(([px, py], i) => (
          <g key={i} transform={`translate(${px} ${py})`}>
            <circle r="7" fill={i % 2 ? "#E8A23A" : "#F4D06A"} />
            {i % 3 === 0 && (
              <g className="strand" style={{ animationDelay: `${-i * 0.4}s` }}>
                {[1, 2, 3, 4].map((k) => (
                  <circle key={k} cy={k * 11} r="4.4" fill={k === 4 ? "#C2334F" : "#E8A23A"} />
                ))}
              </g>
            )}
          </g>
        ));
      })()}

      {/* hanging lights: fairy strings + lanterns */}
      {[
        [-400, 40, 1400, 40, 120],
        [-400, -160, 1400, -160, 150],
        [-400, -420, 1400, -420, 170],
      ].map(([x1, y1, x2, y2, sag], s) => {
        const pts = sagPoints(x1, y1, x2, y2, sag, 46);
        return (
          <g key={s}>
            <path d={`M${pts.map((p) => p.join(" ")).join(" L")}`} stroke="#1a0b18" strokeWidth="1.2" fill="none" />
            {pts.map(([px, py], i) => (
              <g key={i} className="twinkle" style={{ animationDelay: `${((i + s) * 0.27) % 2.6}s` }}>
                <circle className="op-bulb" cx={px} cy={py + 5} r="9" fill="#FFD48A" opacity="0.12" />
                <circle className="op-bulb-core" cx={px} cy={py + 5} r="3" fill="#FFE2A8" opacity="0.55" />
              </g>
            ))}
          </g>
        );
      })}
      {[110, 230, 770, 890].map((lx, i) => (
        <g key={lx} transform={`translate(${lx} ${-40 + (i % 2) * 60})`}>
          <g className="sway" style={{ animationDelay: `${-i * 1.3}s` } as CSSProperties}>
            <line x1="0" y1="-500" x2="0" y2="0" stroke="#8a6a32" strokeWidth="1.2" />
            <circle className="op-lantern-glow" cy="34" r="70" fill="url(#op-bokeh)" opacity="0.35" />
            <path d="M-16 0 h32 l-4 10 h-24z" fill="#C9A35E" />
            <path d="M-20 10 C-24 30 -20 52 -12 60 h24 C20 52 24 30 20 10Z" fill="#FFD48A" className="op-lantern" opacity="0.55" />
            <path d="M-20 10 C-24 30 -20 52 -12 60 h24 C20 52 24 30 20 10Z" fill="none" stroke="#C9A35E" strokeWidth="2" />
            <path d="M-12 60 h24 l-6 10 h-12z" fill="#C9A35E" />
            <path d="M0 70 v16" stroke="#C2334F" strokeWidth="3" />
          </g>
        </g>
      ))}
      {/* steps */}
      <rect x={x - 120} y="985" width={w + 240} height="30" fill="#c9b08a" />
      <rect x="-1500" y="1012" width="4000" height="200" fill="#2a1424" />
    </>
  );
}

/** The artwork is static: tapping the button must not re-render hundreds of SVG nodes. */
const OpeningArtMemo = memo(OpeningArt);

export default function Opening({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const cam = useRef<Cam>({ ...REST });
  const [busy, setBusy] = useState(false);
  const { start } = useMusic();
  useTypewriterSequence(
    root,
    ".op-title .typewriter-first .typewriter-char",
    ".op-title .typewriter-middle .typewriter-char",
    ".op-title .typewriter-second .typewriter-char",
  );

  // landscape screens keep the whole entrance (and room for the title) in frame
  const apply = () => applyCam(svg.current, cam.current, 1150 * (cam.current.W / REST.W));

  useEffect(() => {
    apply();
    const r = () => apply();
    window.addEventListener("resize", r);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      // the names settle into place while the entrance gently opens, keeping the first frame readable
      gsap.timeline()
        .from(".opening-identity", { y: -18, scale: 0.96, opacity: 0, duration: 0.85, ease: "power3.out" })
        .from(".opening-identity .typewriter-char", { y: 8, opacity: 0, duration: 0.35, stagger: 0.018, ease: "power2.out" }, "-=0.45")
        .from(".btn-enter", { y: 14, opacity: 0, scale: 0.94, duration: 0.55, ease: "back.out(1.5)" }, "-=0.25");
      gsap.from(cam.current, { W: 860, duration: 1.35, ease: "power2.out", onUpdate: apply });
    }, root);
    return () => {
      window.removeEventListener("resize", r);
      ctx.revert();
    };
  }, []);

  // nothing is persisted: the entrance plays again on every fresh load
  const finish = () => onDone();

  const enter = () => {
    if (busy) return;
    setBusy(true);
    start(); // user gesture → music fades in
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: finish });
      return;
    }
    const q = gsap.utils.selector(root);
    root.current?.classList.add("is-entering"); // stop the idle twinkle; GSAP lights the bulbs now
    const tl = gsap.timeline({ onComplete: finish });
    // ≈1.3 s in total: lights up → curtains part → walk in → warm flood → site
    tl.to(q(".op-text"), { autoAlpha: 0, y: -8, duration: 0.35, ease: "power2.in" }, 0)
      .to(q(".op-bulb"), { opacity: 0.45, duration: 0.35 }, 0)
      .to(q(".op-bulb-core"), { opacity: 1, duration: 0.3 }, 0)
      .to(q(".op-lantern, .op-win"), { opacity: 0.95, duration: 0.4 }, 0.1)
      .to(q(".op-lantern-glow"), { opacity: 0.9, duration: 0.4 }, 0.1)
      .to(q(".op-outline"), { opacity: 1, duration: 0.35 }, 0.15)
      // the floral curtains part
      .to(q(".op-court-dim"), { opacity: 0, duration: 0.7, ease: "power1.inOut" }, 0.15)
      .to(q(".op-court-halo"), { opacity: 1, duration: 0.6 }, 0.2)
      .to(q(".op-curtain-l"), { x: -ARCH.w * 0.44, scaleX: 0.55, transformOrigin: `${ARCH.x}px 0px`, duration: 0.75, ease: "power2.inOut" }, 0.15)
      .to(q(".op-curtain-r"), { x: ARCH.w * 0.44, scaleX: 0.55, transformOrigin: `${ARCH.x + ARCH.w}px 0px`, duration: 0.75, ease: "power2.inOut" }, 0.15)
      // walk in through the entrance, then the warm light takes over
      .to(cam.current, { ...PUSH, duration: 0.8, ease: "power2.in", onUpdate: apply }, 0.5)
      .to(q(".op-flood"), { opacity: 1, duration: 0.3, ease: "power1.in" }, 1);
  };

  return (
    <div ref={root} className="opening-root fixed inset-0 z-[60] overflow-hidden bg-[#0f0714]" role="dialog" aria-modal="true" aria-label="स्वागत">
      <svg ref={svg} className="absolute inset-0 h-full w-full" viewBox="110 230 780 780" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <OpeningArtMemo />
      </svg>
      {/* gentle scrims for text legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#2b1530]/65 via-[#2b1530]/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#0f0714]/85 to-transparent" />

      <div className="op-text absolute inset-x-0 top-0 flex justify-center px-4 pt-[max(1.7rem,4svh)] text-center [@media(max-height:620px)]:pt-3">
        <div className="opening-identity relative flex max-w-3xl flex-col items-center py-4 [@media(max-height:620px)]:py-2">
          <div className="opening-monogram" aria-hidden="true">
            <span>{wedding.coupleParts[0].slice(0, 1)}</span>
            <i />
            <span>{wedding.coupleParts[2].slice(0, 1)}</span>
          </div>
          <p className="opening-kicker font-serif text-[0.82rem] tracking-[0.22em] text-[#f3e1ae]">जश्न-ए-शादी</p>
        <h1 className="op-title mt-3 [@media(max-height:620px)]:mt-1 flex flex-col items-center font-display leading-[1.08] md:flex-row md:items-center md:gap-5" aria-label={wedding.couple}>
          <span className="gold-text gold-shine text-[clamp(2.6rem,10vw,4.6rem)] [@media(max-height:620px)]:text-[2.2rem]"><TypewriterText className="typewriter-first" text={wedding.coupleParts[0]} /></span>
          <span className="my-1 flex items-center gap-3 font-serif text-[clamp(1.05rem,3.6vw,1.35rem)] text-[#f6e9ca] md:my-0 md:pt-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d8bc86]" />
            <TypewriterText className="typewriter-middle" text={wedding.coupleParts[1]} />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d8bc86]" />
          </span>
          <span className="gold-text gold-shine text-[clamp(2.6rem,10vw,4.6rem)] [@media(max-height:620px)]:text-[2.2rem]"><TypewriterText className="typewriter-second" text={wedding.coupleParts[2]} /></span>
        </h1>
        <p className="opening-date mt-3 font-serif text-[clamp(1.05rem,3.6vw,1.3rem)] text-[#fbf5ea] [@media(max-height:620px)]:mt-1">{wedding.weddingDateShort}</p>
        </div>
      </div>

      <div className="op-text absolute inset-x-0 bottom-0 flex justify-center px-6 pb-[max(2.8rem,calc(env(safe-area-inset-bottom)+1.6rem),7svh)]">
        <button type="button" onClick={enter} disabled={busy} className="btn-enter">
          <span className="relative z-[1]">आगे देखें</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="relative z-[1]">
            <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="op-flood pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#fff7e6,#fbf5ea_60%,#f4e9d6)] opacity-0" />
    </div>
  );
}
