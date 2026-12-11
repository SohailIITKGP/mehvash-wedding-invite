"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { archPath, petalRing } from "@/lib/svg";
import { FairyLights, JaliPattern } from "./ornaments";
import { mapsUrl, wedding } from "@/lib/wedding";


/** Illustrated celebration hall facade — an artistic impression, not a photo of the venue. */
function Hall() {
  return (
    <svg viewBox="0 0 600 340" className="w-full" aria-hidden="true">
      <defs>
        <JaliPattern id="vnJali" size={14} stroke="#C8A66A" opacity={0.5} width={0.6} />
        <linearGradient id="vnWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E7C8" />
          <stop offset="1" stopColor="#E2C89A" />
        </linearGradient>
        <radialGradient id="vnDoor" cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#FFE7B0" />
          <stop offset="1" stopColor="#D39A4E" />
        </radialGradient>
      </defs>
      {/* parapet with small domes */}
      {[90, 210, 390, 510].map((x) => (
        <g key={x}>
          <path d={`M${x - 22} 90 C${x - 22} 66 ${x - 8} 56 ${x} 52 C${x + 8} 56 ${x + 22} 66 ${x + 22} 90Z`} fill="#E9D3A6" stroke="#B8965A" />
          <path d={`M${x - 1.5} 52 L${x} 40 L${x + 1.5} 52Z`} fill="#B8965A" />
        </g>
      ))}
      <path d="M250 90 C250 40 280 22 300 18 C320 22 350 40 350 90Z" fill="#E9D3A6" stroke="#B8965A" />
      <path d="M298 18 L300 2 L302 18Z" fill="#B8965A" />
      <rect x="30" y="88" width="540" height="232" fill="url(#vnWall)" stroke="#B8965A" />
      <rect x="30" y="88" width="540" height="12" fill="#C8A66A" />
      {/* side arches */}
      {[50, 150, 390, 490].map((x) => (
        <g key={x} transform={`translate(${x} 140)`}>
          <path d={archPath(60, 140, 50, 5)} fill="url(#vnDoor)" opacity="0.8" />
          <path d={archPath(60, 140, 50, 5)} fill="url(#vnJali)" />
          <path d={archPath(60, 140, 50, 5)} fill="none" stroke="#A8843F" strokeWidth="1.4" />
        </g>
      ))}
      {/* grand entrance */}
      <g transform="translate(232 120)">
        <path d={archPath(136, 200, 70, 7)} fill="url(#vnDoor)" />
        <path d={archPath(136, 200, 70, 7)} fill="none" stroke="#A8843F" strokeWidth="2" />
      </g>
      {/* floral swags */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${30 + i * 108} 104 Q${84 + i * 108} 130 ${138 + i * 108} 104`} stroke="#E8A23A" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="0.1 7" />
      ))}
      {[120, 480].map((x) => (
        <g key={x} transform={`translate(${x} 320)`}>
          <path d={petalRing(10, 4, 22, 9)} fill="#C98694" />
          <circle r="5" fill="#C8A66A" />
        </g>
      ))}
      <rect x="0" y="318" width="600" height="22" fill="#C8A66A" opacity="0.5" />
    </svg>
  );
}

export default function Venue() {
  const root = useRef<HTMLElement>(null);
  const daawat = wedding.events.find((e) => e.id === "daawat")!;

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".vn-hall"), { clipPath: "inset(100% 0 0 0)", y: 30 });
      gsap.set(q(".vn-text > *"), { opacity: 0, y: 16 });
      tl.to(q(".vn-hall"), { clipPath: "inset(0% 0 0 0)", y: 0, duration: 1.6, ease: "expo.out" }, 0).to(
        q(".vn-text > *"),
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: "power3.out" },
        0.4,
      );
    },
    { threshold: 0.3 },
  );

  return (
    <section id="sthan" ref={root} className="relative overflow-hidden px-5 py-20 md:py-28" style={{ background: "linear-gradient(180deg, #2b1530 0%, #3e1f42 100%)" }} aria-labelledby="vn-title">
      <FairyLights width={1200} sag={60} count={30} className="absolute left-0 top-0 h-24 w-full opacity-70" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="vn-hall relative overflow-hidden rounded-t-[999px] border border-gold/30 bg-gradient-to-b from-[#4d2752] to-[#2b1530] px-5 pb-4 pt-14">
          <Hall />
          <p className="mt-2 text-center font-sans text-xs text-champagne/55">कलात्मक चित्र</p>
        </div>
        <div className="vn-text text-center md:text-left">
          <p className="eyebrow text-rose">शादी का स्थान</p>
          <h2 id="vn-title" className="mt-4 font-display text-[clamp(2.3rem,8vw,3.8rem)] leading-[1.2] text-ivory">
            {wedding.venue.name}
          </h2>
          <p className="mt-1 font-serif text-[clamp(1.1rem,4vw,1.35rem)] text-champagne">{wedding.venue.area}</p>
          <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-gold to-transparent md:mx-0" />
          <p className="font-serif text-[1.05rem] text-ivory/80">
            {daawat.name} · {daawat.day}, {daawat.date}
            {daawat.time ? ` · ${daawat.time}` : ""}
          </p>
          <div className="mt-8 flex justify-center md:justify-start">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold" aria-label="लोकेशन देखें — रेलवे बारात घर, लालगढ़, बीकानेर (गूगल मैप्स)">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" fill="currentColor" />
              </svg>
              लोकेशन देखें
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
