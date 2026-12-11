"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { archPath, petalRing, sagPoints } from "@/lib/svg";
import { wedding } from "@/lib/wedding";
import Bride from "./Bride";
import { Petals } from "./ornaments";

/** Layered rose-sandstone architecture with the bride standing in warm light. */
function BridalScene() {
  const W = 600;
  const H = 760;
  const back = archPath(520, 720, 300, 9);
  const mid = archPath(420, 640, 270, 9);
  const front = archPath(330, 560, 240, 7);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="दुल्हन का कलात्मक चित्र, गुलाबी महराबों और सुनहरी रोशनी के बीच">
      <defs>
        <radialGradient id="bc-light" cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#FFF3DA" />
          <stop offset="0.6" stopColor="#F6D9C6" />
          <stop offset="1" stopColor="#E3B3AE" />
        </radialGradient>
        <linearGradient id="bc-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E7C3B8" />
          <stop offset="1" stopColor="#CF9C98" />
        </linearGradient>
        <radialGradient id="bc-glow">
          <stop offset="0" stopColor="#FFE7B8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFE7B8" stopOpacity="0" />
        </radialGradient>
        <pattern id="bc-jali" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#F7E6DA" />
          <path d={petalRing(4, 0, 9, 4.2)} transform="translate(11 11)" fill="#D9A9A5" opacity="0.65" />
        </pattern>
        <clipPath id="bc-front">
          <path d={front} transform="translate(135 200)" />
        </clipPath>
      </defs>

      <g className="bc-layer">
        <path d={back} transform="translate(40 40)" fill="url(#bc-stone)" />
        <path d={back} transform="translate(40 40)" fill="none" stroke="#B8925A" strokeOpacity="0.45" strokeWidth="2" />
      </g>
      <g className="bc-layer">
        <path d={mid} transform="translate(90 120)" fill="url(#bc-jali)" />
        <path d={mid} transform="translate(90 120)" fill="none" stroke="#C9A35E" strokeWidth="5" />
      </g>
      <g className="bc-layer">
        <path d={front} transform="translate(135 200)" fill="url(#bc-light)" />
        <g clipPath="url(#bc-front)">
          <circle className="bc-glow" cx="300" cy="420" r="230" fill="url(#bc-glow)" />
          {/* floral strands inside the alcove */}
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 165 + i * 34;
            const len = 70 + Math.abs(4 - i) * 14;
            return (
              <g key={i} transform={`translate(${x} 205)`}>
                <g className="strand" style={{ animationDelay: `${-i * 0.5}s` }}>
                  {Array.from({ length: Math.floor(len / 10) }).map((_, k) => (
                    <circle key={k} cy={k * 10} r="3.6" fill={k % 3 === 2 ? "#E8B4BE" : "#FFFDF6"} />
                  ))}
                </g>
              </g>
            );
          })}
        </g>
        <path d={front} transform="translate(135 200)" fill="none" stroke="#EAD7B3" strokeWidth="12" />
        <path d={front} transform="translate(135 200)" fill="none" stroke="#B8925A" strokeWidth="2.5" />
      </g>

      {/* the bride */}
      <g className="bc-bride">
        <Bride x={175} y={250} width={250} height={540} />
      </g>

      {/* sill with flowers & diyas-like lanterns */}
      <rect x="70" y="730" width="460" height="30" fill="#C99A92" />
      <rect x="54" y="722" width="492" height="12" fill="#E7C3B8" />
      {[110, 170, 430, 490].map((x, i) => (
        <g key={x} transform={`translate(${x} 718)`} className="bc-bloom">
          <path d={petalRing(8, 3, 18, 9)} fill={i % 2 ? "#F3D9D2" : "#FFFDF6"} />
          <circle r="5" fill="#C9A35E" />
        </g>
      ))}
      {/* jhoomar-like garland across the top */}
      {(() => {
        const pts = sagPoints(60, 70, 540, 70, 46, 30);
        return pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 3 : 4.4} fill={i % 3 ? "#EAD7B3" : "#D4A1A6"} className="bc-pearl" />);
      })()}
    </svg>
  );
}

export default function BrideCelebration() {
  const root = useRef<HTMLElement>(null);

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".bc-layer"), { opacity: 0, y: 40 });
      gsap.set(q(".bc-bride"), { opacity: 0, y: 30 });
      gsap.set(q(".bc-glow"), { opacity: 0 });
      gsap.set(q(".bc-bloom, .bc-pearl"), { scale: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });
      gsap.set(q(".bc-text > *"), { opacity: 0, y: 18 });

      tl.to(q(".bc-layer"), { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", stagger: 0.25 }, 0)
        .to(q(".bc-glow"), { opacity: 1, duration: 2.2, ease: "sine.inOut" }, 0.6)
        .to(q(".bc-bride"), { opacity: 1, y: 0, duration: 1.8, ease: "power3.out" }, 0.9)
        .to(q(".bc-pearl"), { scale: 1, duration: 0.4, stagger: 0.025, ease: "back.out(3)" }, 1.0)
        .to(q(".bc-bloom"), { scale: 1, duration: 0.8, stagger: 0.12, ease: "back.out(2)" }, 1.6)
        .to(q(".bc-text > *"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.16, ease: "power3.out" }, 1.2);
    },
    { threshold: 0.35 },
  );

  return (
    <section ref={root} id="dulhan" aria-label={`दुल्हन — ${wedding.bride.firstName}`} className="relative overflow-hidden bg-[linear-gradient(180deg,#F7E4DC_0%,#F4E9D6_100%)] py-20 md:py-28">
      <div className="fade-top" style={{ "--c": "#f6ecdf", "--h": "90px" } as React.CSSProperties} />
      <Petals count={10} colors={["#E8B4BE", "#F3D9D2", "#FFFDF6"]} seed={8} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <div className="mx-auto aspect-[600/760] w-full max-w-[440px] md:max-w-[520px]">
          <BridalScene />
        </div>
        <div className="bc-text text-center md:text-left">
          <p className="eyebrow text-rose-deep">दुल्हन</p>
          <h2 className="mt-3 font-display text-[clamp(3.2rem,13vw,6rem)] leading-[1.1] text-burgundy">{wedding.bride.firstName}</h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3 md:mx-0 md:justify-start" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold md:from-gold md:to-gold/40" />
            <svg viewBox="-10 -10 20 20" width="12" height="12"><path d="M0 -8 L8 0 L0 8 L-8 0Z" fill="#C8A66A" /></svg>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold md:from-transparent md:to-gold/40" />
          </div>
          <p className="mx-auto mt-6 max-w-[30ch] font-serif text-[clamp(1.12rem,3.9vw,1.4rem)] leading-[1.85] text-ink/80 md:mx-0">
            ज़िंदगी की इस नई शुरुआत को अपनों के साथ मनाने की खुशी ही कुछ और है। आपकी मौजूदगी इस खास दिन को और भी यादगार बनाएगी।
          </p>
        </div>
      </div>
    </section>
  );
}
