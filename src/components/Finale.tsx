"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { useNear } from "@/lib/useNear";
import { archPath } from "@/lib/svg";
import { Bloom, FairyLights, Garland, GoldDust, JaliPattern, Lantern, Petals } from "./ornaments";
import { ShareButton } from "./Actions";
import Countdown from "./Countdown";
import { formatPhone, wedding } from "@/lib/wedding";
import { PHONE_ICON, WA_ICON } from "./icons";

export default function Finale() {
  const root = useRef<HTMLElement>(null);
  const near = useNear(root);

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".fn-glow"), { opacity: 0, scale: 0.7 });
      gsap.set(q(".fn-lantern"), { y: -200 });
      gsap.set(q(".fn-in"), { y: 12 });
      tl.to(q(".fn-glow"), { opacity: 1, scale: 1, duration: 2.4, ease: "power2.out" }, 0)
        .to(q(".fn-lantern"), { y: 0, duration: 2, stagger: 0.12, ease: "power3.out" }, 0)
        .to(q(".fn-in"), { y: 0, duration: 0.6, stagger: 0.05, ease: "power2.out" }, 0);
    },
    { threshold: 0.2, ready: near },
  );

  return (
    <section
      id="jashn"
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: "radial-gradient(100% 60% at 50% 100%, #6b3a2a 0%, #3e1f42 45%, #1a0c1e 100%)" }}
      aria-label={wedding.couple}
    >
      {/* night sky glow + courtyard */}
      <div className="fn-glow pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" style={{ background: "radial-gradient(60% 60% at 50% 100%, rgba(255,205,130,0.45), transparent 70%)" }} />
      {near && (
        <>
      <svg className="fn-far absolute inset-x-0 bottom-0 h-[72%] w-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <JaliPattern id="fnJali" size={22} opacity={0.4} stroke="#E2C48C" />
          <radialGradient id="fnArch" cx="50%" cy="85%" r="75%">
            <stop offset="0" stopColor="#FFDCA0" stopOpacity="0.85" />
            <stop offset="0.6" stopColor="#B57A35" stopOpacity="0.25" />
            <stop offset="1" stopColor="#2b1530" stopOpacity="0" />
          </radialGradient>
        </defs>
        <linearGradient id="fnWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24112a" stopOpacity="0" /><stop offset="0.3" stopColor="#24112a" /></linearGradient>
        <rect y="60" width="1200" height="540" fill="url(#fnWall)" />
        {[0, 200, 400, 600, 800, 1000].map((x, i) => (
          <g key={x} transform={`translate(${x + 30} ${i === 2 || i === 3 ? 160 : 220})`}>
            <path d={archPath(140, i === 2 || i === 3 ? 440 : 380, 150, 7)} fill="url(#fnArch)" />
            <path d={archPath(140, i === 2 || i === 3 ? 440 : 380, 150, 7)} fill="url(#fnJali)" opacity="0.5" />
            <path d={archPath(140, i === 2 || i === 3 ? 440 : 380, 150, 7)} fill="none" stroke="#C8A66A" strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        ))}
        <rect y="586" width="1200" height="14" fill="#C8A66A" opacity="0.3" />
      </svg>

        </>
      )}
      {near && (
        <>
      <div className="pointer-events-none absolute inset-x-0 top-0" aria-hidden="true">
        <FairyLights width={1200} sag={120} count={40} className="absolute left-0 top-0 h-40 w-full" />
        <FairyLights width={1200} sag={70} count={30} className="absolute left-0 top-6 h-24 w-full opacity-70" color="#FFD9A8" />
        <Garland width={1200} sag={60} strands={9} strandLen={100} bud={8} colors={["#FFF4E2", "#E8B4BE", "#C98694", "#F2C14E"]} className="absolute left-0 top-0 w-full" seed={77} />
        {[6, 24, 72, 90].map((l, i) => (
          <div key={l} className={`fn-lantern absolute top-0 ${i === 1 || i === 2 ? "hidden sm:block" : ""}`} style={{ left: `${l}%`, width: "clamp(34px,8vw,64px)" }}>
            <Lantern chain={70 + ((i * 47) % 90)} className="sway w-full" style={{ animationDelay: `${-i * 1.3}s` }} />
          </div>
        ))}
      </div>

        </>
      )}
      <GoldDust count={18} />
      <Petals count={10} seed={51} colors={["#E8B4BE", "#FFF4E2", "#EAD7B3"]} />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-12 pt-44 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 45% at 50% 50%, rgba(26,12,30,0.6), transparent 75%)" }} aria-hidden="true" />
        <h2 className="fn-in flex flex-col items-center font-display leading-[1.06]" aria-label={wedding.couple}>
          <span className="gold-text gold-shine text-[clamp(2.8rem,12vw,5.8rem)]">{wedding.coupleParts[0]}</span>
          <span className="my-1 font-serif text-[clamp(1.1rem,4vw,1.6rem)] text-rose">{wedding.coupleParts[1]}</span>
          <span className="gold-text gold-shine text-[clamp(2.8rem,12vw,5.8rem)]">{wedding.coupleParts[2]}</span>
        </h2>
        <p className="fn-in mt-1 font-serif text-[clamp(1.2rem,5vw,1.6rem)] text-champagne">{wedding.weddingDateShort}</p>
        <Countdown className="fn-in mt-9" />
        <p className="fn-in mx-auto mt-9 max-w-md font-serif text-[clamp(1.1rem,4.6vw,1.35rem)] leading-relaxed text-ivory [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
          हमारी खुशियों में शामिल होने के लिए आपका दिल से स्वागत है।
        </p>
        <p className="fn-in mt-6 font-display text-[clamp(1.6rem,7vw,2.4rem)] leading-[1.4] text-[#E8B4BE] [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]">आपकी आमद का इंतज़ार रहेगा।</p>
        <div className="fn-in mt-10 flex w-full max-w-md justify-center">
          <ShareButton />
        </div>
      </div>

      {/* foreground flowers */}
      {near && (
        <>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40" aria-hidden="true">
        <Bloom className="absolute -bottom-10 -left-8 w-40 opacity-90 md:w-56" />
        <Bloom className="absolute -bottom-12 left-16 w-24 opacity-80 md:left-36 md:w-32" c1="#FFF4E2" c2="#F8E6CC" c3="#fff" />
        <Bloom className="absolute -bottom-10 -right-8 w-40 opacity-90 md:w-56" />
        <Bloom className="absolute -bottom-12 right-16 w-24 opacity-80 md:right-36 md:w-32" c1="#FFF4E2" c2="#F8E6CC" c3="#fff" />
      </div>

        </>
      )}
      <footer
        className="relative z-10 bg-gradient-to-t from-[#1a0c1e]/90 via-[#1a0c1e]/65 to-transparent px-6 pt-14 text-center"
        style={{ paddingBottom: "max(5.25rem, calc(env(safe-area-inset-bottom) + 4.5rem))" }}
      >
        <p className="font-serif text-[0.98rem] text-[#F4E9D6]/90">मेहवश के परिवार की ओर से, प्यार के साथ</p>
        <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden="true" />
        {/* developer credit + contact (secondary; the company name itself is plain text) */}
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <p className="font-latin text-[0.95rem] tracking-[0.06em] text-[#EAD7B3]/85">Developed by Konnsept LLP</p>
          <span className="hidden h-4 w-px bg-[#EAD7B3]/30 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:+91${wedding.developer.phone}`}
              aria-label={`Konnsept LLP: ${formatPhone(wedding.developer.phone)} पर कॉल करें`}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-sans text-[0.95rem] tabular-nums text-[#F4E9D6]"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#D8BC86]" aria-hidden="true">
                <path fill="currentColor" d={PHONE_ICON} />
              </svg>
              {formatPhone(wedding.developer.phone)}
            </a>
            <a
              href={wedding.developer.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Konnsept LLP को WhatsApp करें"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1E7A4C] px-3.5 font-sans text-[0.88rem] font-medium text-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.6)] transition-colors hover:bg-[#186640]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path fill="currentColor" d={WA_ICON} />
              </svg>
              WhatsApp करें
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
