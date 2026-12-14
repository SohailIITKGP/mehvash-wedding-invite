"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { useNear } from "@/lib/useNear";
import { applyCam, type Cam } from "@/lib/camera";
import { petalRing } from "@/lib/svg";
import { wedding } from "@/lib/wedding";
import HaldiWorld from "./haldi/HaldiWorld";
import ReplayButton from "./ReplayButton";
import { Petals } from "./ornaments";
import { TypewriterText, typewriterChars } from "./TypewriterText";

/** Camera shots (centre x, visible width, bottom edge) in HaldiWorld units. */
const SHOTS = {
  wide: { open: { cx: 800, W: 720, b: 600 }, reveal: { cx: 800, W: 1640, b: 1000 }, settle: { cx: 800, W: 1460, b: 996 } },
  tall: { open: { cx: 800, W: 440, b: 640 }, reveal: { cx: 800, W: 1000, b: 1000 }, settle: { cx: 800, W: 820, b: 990 } },
};

const haldi = wedding.events.find((e) => e.id === "haldi")!;

export default function Haldi() {
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const cam = useRef<Cam>({ ...SHOTS.wide.settle });
  const near = useNear(root);

  // keep the frame tall enough on very wide screens, without limiting the opening close-up
  const apply = () => applyCam(svg.current, cam.current, cam.current.W * 0.56);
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

      gsap.set(q(".hd-dim"), { opacity: 0.22 });
      gsap.set(q(".hd-wallbase"), { opacity: 0 });
      gsap.set(q(".hd-rays"), { opacity: 0 });
      gsap.set(q(".hd-halo"), { opacity: 0 });
      gsap.set(q(".hd-drape"), { y: -90, opacity: 0 });
      gsap.set(q(".hd-swag"), { scaleY: 0, transformOrigin: "50% 0%", transformBox: "fill-box" });
      gsap.set(q(".hd-fringe"), { y: -120 });
      gsap.set(q(".hd-wall"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", transformBox: "fill-box" });
      gsap.set(q(".hd-arch-garland"), { opacity: 0 });
      gsap.set(q(".hd-props, .hd-plant"), { y: 40, opacity: 0 });
      gsap.set(q(".hd-bride"), { y: 26, opacity: 0 });
      gsap.set(q(".hd-fg"), { y: 120 });
      gsap.set(q(".hd-line"), { y: 10 });
      typewriterChars(tl, q(".hd-title .typewriter-char"), 0, 0.12);

      // 1 — courtyard reveal: the sun comes up over the arcade, the camera drifts back
      tl.to(q(".hd-dim"), { opacity: 0, duration: 1.5, ease: "sine.inOut" }, 0)
        .to(q(".hd-rays"), { opacity: 1, duration: 1.7, ease: "sine.inOut" }, 0.15)
        .to(q(".hd-fringe"), { y: 0, duration: 1, ease: "power3.out" }, 0.1)
        .to(q(".hd-swag"), { scaleY: 1, duration: 0.8, ease: "back.out(1.6)", stagger: 0.05 }, 0.2)
        .to(cam.current, shot(S.reveal, 2.8, "power3.inOut"), 0.3);
      // 2 — floral celebration: drapes fall, the flower wall blooms row by row
      tl.to(q(".hd-drape"), { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08 }, 0.7)
        .to(q(".hd-wallbase"), { opacity: 1, duration: 0.6, ease: "sine.out" }, 0.3)
        .to(q(".hd-wall"), { opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.4)", stagger: 0.08 }, 0.35)
        .to(q(".hd-arch-garland"), { opacity: 1, duration: 0.85, ease: "sine.inOut" }, 1.5)
        .to(q(".hd-props, .hd-plant"), { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", stagger: 0.07 }, 1.7)
        .to(q(".hd-fg"), { y: 0, duration: 0.9, ease: "power3.out" }, 1.8);
      // 3 — the bridal moment
      tl.to(q(".hd-halo"), { opacity: 1, duration: 1.2, ease: "sine.inOut" }, 1.8)
        .to(q(".hd-bride"), { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 2);
      // 4 — final composition and the details
      tl.to(cam.current, shot(S.settle, 1.5, "sine.inOut"), 3.2)
        .to(q(".hd-line"), { y: 0, duration: 0.6, ease: "power2.out", stagger: 0.05 }, 0);
    },
    { threshold: 0.25, track: true, ready: near },
  );

  return (
    <section
      id="haldi"
      ref={root}
      aria-label="हल्दी"
      className="relative overflow-hidden pb-14 pt-12 md:pb-20 md:pt-14 lg:pb-12 lg:pt-10"
      style={{ background: "linear-gradient(180deg, #F4E9D6 0%, #FBF1DC 18%, #F8E7C2 72%, #F6ECDA 100%)" }}
    >
      <div className="cinematic-frame relative mx-auto aspect-[4/5] w-full max-w-[1400px] sm:aspect-[16/10] md:aspect-[16/9] md:max-h-[68svh]">
        <svg
          ref={svg}
          viewBox="70 -40 1460 1036"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="हल्दी का आँगन: धूप में सजी महराबें, गेंदे के फूलों की लड़ियाँ, हल्दी के पीले पर्दे और पीतल के कटोरे; बीच में पीले लिबास में दुल्हन का कलात्मक चित्र"
        >
          {near && <HaldiWorld />}
        </svg>
        <Petals count={9} colors={["#F4B63A", "#E8892A", "#FFF3DA", "#F5B79A"]} seed={24} />
        {/* edges melt into the section so the frame never looks boxed in */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#1b1420] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#211722] to-transparent" />
        <div className="absolute bottom-4 left-4 z-10">
          <ReplayButton visible={state === "done"} onClick={replay} className="!bg-[#8A5A12]/70" />
        </div>
      </div>

      <div className="relative mx-auto mt-4 px-5 text-center md:mt-5">
        <div className="hd-line mx-auto flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9962B]" />
          <svg viewBox="-12 -12 24 24" width="20" height="20">
            <path d={petalRing(10, 2, 10, 4.5)} fill="#E8892A" />
            <circle r="4.5" fill="#F4B63A" />
          </svg>
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9962B]" />
        </div>
        <h2 className="hd-line hd-title mt-3 font-display text-[clamp(2.8rem,11vw,4.6rem)] leading-[1.15] text-[#ffcf65]"><TypewriterText text="हल्दी" /></h2>
        <p className="hd-line mt-2 font-serif text-[clamp(1.15rem,4.4vw,1.5rem)] text-ink">{haldi.date}</p>
        {haldi.time && (
          <p className="hd-line mt-1 font-serif text-[clamp(1.02rem,4vw,1.25rem)] text-[#f4d18c]">
            {haldi.day} <span className="px-1 text-[#C9962B]">|</span> {haldi.time}
          </p>
        )}
      </div>
    </section>
  );
}
