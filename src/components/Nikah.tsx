"use client";

import { useEffect, useRef } from "react";
import { useScene } from "@/lib/useScene";
import { useNear } from "@/lib/useNear";
import { applyCam, type Cam } from "@/lib/camera";
import { wedding } from "@/lib/wedding";
import NikahWorld from "./nikah/NikahWorld";
import Bride from "./Bride";
import Figure, { FigureDefs } from "./figures/Figure";
import { archPath } from "@/lib/svg";
import ReplayButton from "./ReplayButton";
import gsap from "gsap";

const SHOTS = {
  wide: { open: { cx: 800, W: 640, b: 700 }, reveal: { cx: 800, W: 1600, b: 1120 }, rite: { cx: 800, W: 1150, b: 1030 } },
  tall: { open: { cx: 800, W: 460, b: 720 }, reveal: { cx: 800, W: 1040, b: 1110 }, rite: { cx: 805, W: 780, b: 990 } },
};

const nikah = wedding.events.find((e) => e.id === "nikah")!;

function BrideCutaway() {
  const arch = archPath(300, 400, 150, 7);
  return (
    <svg viewBox="0 0 300 400" className="h-full w-full" role="img" aria-label="दुल्हन अपने घर की औरतों के साथ, अलग कमरे में">
      <FigureDefs />
      <defs>
        <clipPath id="nk-cut">
          <path d={arch} />
        </clipPath>
        <linearGradient id="nk-cut-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D9D2" />
          <stop offset="1" stopColor="#D9A3A6" />
        </linearGradient>
        <radialGradient id="nk-cut-glow" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#FFF4DE" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF4DE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath="url(#nk-cut)">
        <rect width="300" height="400" fill="url(#nk-cut-bg)" />
        <path d={archPath(150, 260, 110, 5)} transform="translate(75 60)" fill="#FBEFE4" opacity="0.7" />
        <rect width="300" height="400" fill="url(#nk-cut-glow)" />
        <rect y="352" width="300" height="48" fill="#A65E6C" />
        <Figure
          s={{ outfit: "anarkali", head: "dupatta", top: "#EAD7B3", accent: "#B8925A", headColor: "#F4E9D6", skin: "#D6A47E", hl: [[-20, -110], [-20, -110]], hr: [[14, -132], [14, -134]], d: 3 }}
          x={56}
          y={392}
          scale={1.1}
        />
        <Figure
          s={{ outfit: "lehenga", head: "dupatta", top: "#6E1F33", bottom: "#7E2A3F", accent: "#E7C98A", headColor: "#EAD7B3", skin: "#C99572", hl: [[-14, -134], [-14, -132]], hr: [[22, -110], [22, -110]], d: 3, dl: -1 }}
          x={246}
          y={392}
          scale={1.1}
        />
        <Bride x={62} y={62} width={176} height={410} />
      </g>
      <path d={arch} fill="none" stroke="#B8925A" strokeWidth="4" />
    </svg>
  );
}

export default function Nikah() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const cam = useRef<Cam>({ ...SHOTS.wide.rite });
  const near = useNear(root);

  const apply = () => applyCam(svg.current, cam.current);
  useEffect(() => {
    const r = () => apply();
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);

  const { state, replay } = useScene(
    root,
    ({ tl, q }) => {
      const el = svg.current!;
      const S = el.clientWidth / Math.max(1, el.clientHeight) < 0.95 ? SHOTS.tall : SHOTS.wide;
      Object.assign(cam.current, S.open);
      apply();
      const shot = (to: Cam, duration: number, ease = "power2.inOut") => ({ ...to, duration, ease, onUpdate: apply });

      gsap.set(q(".nk-guest"), { y: 70, autoAlpha: 0 });
      gsap.set(q(".nk-fam"), { autoAlpha: 0 });
      gsap.set(q(".nk-glow"), { opacity: 0.1 });
      gsap.set(q(".nk-cutaway"), { autoAlpha: 0, y: 24, scale: 0.97 });
      gsap.set(q(".nk-line"), { y: 10 });

      // 1 — venue reveal: from the chandelier and flowers, the hall opens up
      tl.to(q(".nk-glow"), { opacity: 0.5, duration: 1.6, stagger: 0.2 }, 0.1);
      tl.to(cam.current, shot(S.reveal, 3.8, "power3.inOut"), 0.3);
      // 2 — guests settle in
      tl.to(q(".nk-fam"), { autoAlpha: 1, duration: 0.9, stagger: 0.12 }, 2.0);
      tl.to(q(".nk-guest"), { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: 0.09 }, 2.2);
      // 3 — the ceremony in progress
      tl.to(cam.current, shot(S.rite, 3.0, "sine.inOut"), 4.3);
      // 4 — the bride, in her own room, and the details
      tl.to(q(".nk-cutaway"), { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }, 6.2);
      tl.to(q(".nk-line"), { y: 0, duration: 0.6, ease: "power2.out", stagger: 0.05 }, 0);
    },
    { threshold: 0.25, track: true, ready: near },
  );

  return (
    <section id="nikah" ref={root} aria-label="निकाह" className="relative overflow-hidden bg-[#F4E9D6] pb-12 pt-12 md:pb-16 md:pt-14">

      <div className="cinematic-frame relative mx-auto aspect-[4/5] w-full max-w-[1400px] sm:aspect-[16/10] md:aspect-[16/9] md:max-h-[68svh]">
        <svg
          ref={svg}
          viewBox="250 395 1100 615"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="निकाह का हॉल: फूलों की सजावट, झूमर, कालीन; दूल्हा क़ाज़ी साहब और दो गवाहों के साथ बैठे हैं, आस-पास परिवार और मेहमान"
        >
          {near && <NikahWorld />}
        </svg>
        {/* gentle vignette: draws the eye to the ceremony */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_55%,rgba(110,31,51,0.18)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4E9D6] to-transparent" />
        <div className="absolute bottom-4 left-4 z-10">
          <ReplayButton visible={state === "done"} onClick={replay} className="!bg-burgundy/70" />
        </div>
      </div>

      <div className="mx-auto mt-4 grid max-w-5xl grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] items-center gap-5 px-5 md:mt-6 md:grid-cols-[220px_1fr] md:gap-10 lg:grid-cols-[260px_1fr]">
        <div className="nk-cutaway mx-auto aspect-[3/4] w-full max-w-[260px]">
          {near && <BrideCutaway />}
        </div>
        <div className="text-left">
          <h2 className="nk-line nk-title font-display text-[clamp(2.6rem,9vw,4.4rem)] leading-[1.1] text-burgundy">निकाह</h2>
          <p className="nk-line nk-couple mt-2 flex flex-col font-display text-[clamp(1.25rem,4.2vw,1.9rem)] leading-[1.25] text-plum" aria-label={wedding.couple}>
            <span>{wedding.bride.fullName}</span>
            <span className="font-serif text-[0.8em] text-rose-deep">{wedding.coupleParts[1]}</span>
            <span>{wedding.groom.fullName}</span>
          </p>
          <div className="nk-line mt-4 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
          <p className="nk-line mt-4 font-serif text-[clamp(1.02rem,3.2vw,1.25rem)] text-ink/85">{wedding.weddingDay}</p>
          <p className="nk-line mt-1 font-serif text-[clamp(1.02rem,3.2vw,1.25rem)] text-burgundy">{nikah.time}</p>
        </div>
      </div>
    </section>
  );
}
