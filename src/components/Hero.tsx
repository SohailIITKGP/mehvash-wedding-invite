"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { archPath, petalRing } from "@/lib/svg";
import { wedding } from "@/lib/wedding";
import { TypewriterText, useTypewriterLoop, useTypewriterPair } from "./TypewriterText";

gsap.registerPlugin(useGSAP);

function Spray({ flip = false }: { flip?: boolean }) {
  // a soft rose & champagne floral spray (corner)
  const blooms: [number, number, number, string][] = [
    [40, 250, 34, "#F3D9D2"],
    [96, 214, 26, "#FFFDF6"],
    [20, 176, 22, "#E8C9A6"],
    [140, 262, 20, "#D4A1A6"],
    [70, 130, 16, "#FFFDF6"],
    [176, 226, 14, "#F3D9D2"],
  ];
  return (
    <svg viewBox="0 0 260 300" className="h-full w-full" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <g stroke="#8D9B72" strokeWidth="2" fill="none" opacity="0.8">
        <path d="M0 300 C40 230 70 160 74 90" />
        <path d="M0 300 C80 260 150 250 230 200" />
      </g>
      {[
        [60, 150, -30],
        [110, 250, 20],
        [180, 214, -10],
        [40, 210, 40],
        [200, 196, 30],
      ].map(([x, y, r], i) => (
        <path key={i} d="M0 0 c10 -8 26 -8 34 0 c-10 8 -26 8 -34 0z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#A3AE8B" />
      ))}
      {blooms.map(([x, y, r, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={petalRing(8, r * 0.18, r, r * 0.55)} fill={c} />
          <path d={petalRing(6, r * 0.1, r * 0.6, r * 0.38, 0.4)} fill="#fff" opacity="0.55" />
          <circle r={r * 0.18} fill="#C9A35E" />
        </g>
      ))}
    </svg>
  );
}

function ScrollCue({ show }: { show: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 90);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = () => document.getElementById("dulhan")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const visible = show && !scrolled;
  return (
    <button
      type="button"
      onClick={go}
      aria-label="नीचे स्क्रॉल करें — आगे की जानकारी देखें"
      className="h-cue absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full px-5 pb-1 pt-2 text-plum transition-opacity duration-700"
      style={{ bottom: "max(1.1rem, calc(env(safe-area-inset-bottom) + 0.6rem))", opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <span className="font-serif text-[0.98rem] tracking-wide sm:hidden">नीचे देखें</span>
      <span className="hidden font-serif text-[1.02rem] tracking-wide sm:inline">नीचे स्क्रॉल करें</span>
      <svg viewBox="0 0 28 52" width="28" height="52" aria-hidden="true" className="overflow-visible">
        <line x1="14" y1="2" x2="14" y2="34" stroke="#B8925A" strokeOpacity="0.25" strokeWidth="1.4" />
        <line className="scroll-cue-line" x1="14" y1="2" x2="14" y2="34" pathLength={1} strokeDasharray="0.45 1" stroke="#6E1F33" strokeWidth="1.6" strokeLinecap="round" />
        <g className="scroll-cue-arrow">
          <path d="M6 36 L14 44 L22 36" fill="none" stroke="#6E1F33" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </button>
  );
}

export default function Hero({ revealed }: { revealed: boolean }) {
  const root = useRef<HTMLElement>(null);
  const welcome = useRef<HTMLParagraphElement>(null);
  useTypewriterPair(root, ".h-title .typewriter-first .typewriter-char", ".h-title .typewriter-second .typewriter-char", revealed, 1.4);
  useTypewriterLoop(welcome, ".typewriter-char", revealed, 1.4);

  useGSAP(
    () => {
      if (!revealed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      // Content first: the names, date and welcome are NEVER hidden. They only
      // settle with a short lift; ornaments get a quick (~1s) reveal around them.
      // No blur filters on text (very expensive on Android GPUs).
      const tl = gsap.timeline();
      tl.fromTo(".h-text", { y: 10 }, { y: 0, duration: 0.6, ease: "power2.out", clearProps: "transform" }, 0)
        .from(".h-arch", { scale: 1.04, opacity: 0.35, duration: 1, ease: "power2.out", stagger: 0.08 }, 0)
        .from(".h-strand", { y: -60, duration: 0.9, ease: "power3.out", stagger: 0.02 }, 0)
        .from(".h-spray", { y: 40, opacity: 0.4, duration: 0.9, ease: "power3.out" }, 0.1);
    },
    { scope: root, dependencies: [revealed] },
  );

  // ambient loops only run while the hero is actually visible (not under the opening, not scrolled away)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let onScreen = true;
    const sync = () => el.classList.toggle("scene-off", !revealed || !onScreen);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    sync();
    return () => io.disconnect();
  }, [revealed]);

  const outer = archPath(520, 760, 300, 9);
  const inner = archPath(440, 700, 290, 9);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ivory paper px-5 pb-32 pt-24 [@media(max-height:800px)]:pb-24 [@media(max-height:800px)]:pt-16">
      {/* warm wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#fff9ef_0%,#fbf5ea_45%,#f1e3cc_100%)]" />

      {/* layered arches */}
      <svg viewBox="-20 -20 560 800" className="pointer-events-none absolute left-1/2 top-[52%] h-[min(94svh,980px)] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <path className="h-arch" d={outer} fill="#F4E9D6" stroke="#EAD7B3" strokeWidth="2" style={{ transformOrigin: "260px 760px" }} />
        <path className="h-arch" d={inner} transform="translate(40 50)" fill="#FBF5EA" stroke="#B8925A" strokeOpacity="0.55" strokeWidth="1.5" style={{ transformOrigin: "260px 760px" }} />
        <path className="h-arch" d={archPath(400, 650, 280, 9)} transform="translate(60 92)" fill="none" stroke="#3E1F42" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 6" style={{ transformOrigin: "260px 760px" }} />
      </svg>

      {/* hanging strands */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-[clamp(14px,4vw,40px)]" aria-hidden="true">
        {Array.from({ length: 11 }).map((_, i) => {
          const len = 44 + (5 - Math.abs(5 - i)) * 13;
          return (
            <svg key={i} viewBox={`0 0 12 ${len}`} width="12" height={len} className="h-strand overflow-visible">
              <g className="strand" style={{ animationDelay: `${-i * 0.4}s`, transformOrigin: "6px 0" } as CSSProperties}>
                <line x1="6" y1="0" x2="6" y2={len} stroke="#B8925A" strokeOpacity="0.5" strokeWidth="0.6" />
                {Array.from({ length: Math.floor(len / 11) }).map((_, k) => (
                  <circle key={k} cx="6" cy={6 + k * 11} r={k % 4 === 3 ? 3.4 : 4} fill={k % 4 === 3 ? "#D4A1A6" : "#FFFDF6"} stroke="#E8DCC6" strokeWidth="0.5" />
                ))}
              </g>
            </svg>
          );
        })}
      </div>

      <div className="h-spray pointer-events-none absolute bottom-0 left-0 h-[min(36vw,300px)] w-[min(32vw,260px)]">
        <Spray />
      </div>
      <div className="h-spray pointer-events-none absolute bottom-0 right-0 h-[min(36vw,300px)] w-[min(32vw,260px)]">
        <Spray flip />
      </div>

      <div className="h-text relative z-10 flex max-w-xl flex-col items-center rounded-[48px] bg-[radial-gradient(closest-side,rgba(251,245,234,0.92),rgba(251,245,234,0.7)_70%,rgba(251,245,234,0))] px-6 py-4 text-center [@media(max-height:800px)]:py-1">
        <p className="font-serif text-[1.02rem] text-burgundy">जश्न-ए-शादी</p>
        <h1 className="h-title mt-5 [@media(max-height:800px)]:mt-3 flex flex-col items-center font-display leading-[1.05] text-[#2B1530]" aria-label={wedding.couple}>
          <span className="block text-[clamp(3rem,13vw,6.2rem)]"><TypewriterText className="typewriter-first" text={wedding.coupleParts[0]} /></span>
          <span className="my-2 flex items-center gap-3 font-serif text-[clamp(1.15rem,4vw,1.6rem)] text-[#8E3B52]">
            <svg viewBox="-10 -10 20 20" width="12" height="12" aria-hidden="true">
              <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
            </svg>
            <TypewriterText className="typewriter-middle" text={wedding.coupleParts[1]} />
            <svg viewBox="-10 -10 20 20" width="12" height="12" aria-hidden="true">
              <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
            </svg>
          </span>
          <span className="block text-[clamp(3rem,13vw,6.2rem)]"><TypewriterText className="typewriter-second" text={wedding.coupleParts[2]} /></span>
        </h1>
        <p className="mt-6 [@media(max-height:800px)]:mt-4 font-serif text-[clamp(0.98rem,3.4vw,1.15rem)] text-[#4A3440]">
          {wedding.bride.fullName} <span className="text-gold">·</span> {wedding.groom.fullName}
        </p>
        <div className="mt-5 [@media(max-height:800px)]:mt-3 flex items-center gap-3 text-gold" aria-hidden="true">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold" />
        </div>
        <p className="mt-5 [@media(max-height:800px)]:mt-3 font-serif text-[clamp(1.15rem,4vw,1.5rem)] text-[#2B1530]">{wedding.weddingDay}</p>
        <p ref={welcome} className="h-welcome mt-2 max-w-[26ch] font-serif text-[clamp(1rem,3.4vw,1.2rem)] leading-relaxed text-[#4A3440]">
          <TypewriterText text="बेलिम ख़ानदान आपका तहे दिल से स्वागत करता है।" />
        </p>
      </div>
      <ScrollCue show={revealed} />
    </section>
  );
}
