"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { petalRing } from "@/lib/svg";
import { formatPhone, wedding } from "@/lib/wedding";
import { PHONE_ICON, WA_ICON } from "./icons";
import { TypewriterText, useTypewriterLoop, useTypewriterSequence } from "./TypewriterText";

const INVITE = [
  "हमारे परिवार में खुशियों का एक खास मौका आने वाला है।",
  "इस खुशी के मौके पर आप सपरिवार शामिल होकर हमारी खुशियाँ बढ़ाएँ।",
  "आपकी मौजूदगी और दुआएँ हमारे लिए बहुत खास हैं।",
];

function Side({ title, person, father, mother, city, tone }: { title: string; person: string; father: string; mother: string; city: string; tone: string }) {
  return (
    <div className="fm-rise text-center">
      <p className="font-serif text-[0.95rem]" style={{ color: tone }}>
        {title}
      </p>
      <p className="mt-2 font-display text-[clamp(1.8rem,6.5vw,2.5rem)] leading-[1.25] text-plum">{person}</p>
      <p className="mt-3 font-serif text-[clamp(1.05rem,3.8vw,1.2rem)] text-ink/85">{father}</p>
      <p className="mt-1 font-serif text-[clamp(1.05rem,3.8vw,1.2rem)] text-ink/85">{mother}</p>
      <p className="mt-1 font-serif text-[0.98rem] text-[#5A4450]">{city}</p>
    </div>
  );
}

export default function Family() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const welcome = useRef<HTMLParagraphElement>(null);
  useTypewriterSequence(
    title,
    ".typewriter-first .typewriter-char",
    ".typewriter-middle .typewriter-char",
    ".typewriter-second .typewriter-char",
    true,
    1.4,
  );
  useTypewriterLoop(welcome, ".typewriter-char");

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".fm-rise"), { y: 10 });
      gsap.set(q(".fm-rule"), { scaleY: 0 });
      tl.to(q(".fm-rise"), { y: 0, duration: 0.5, stagger: 0.03, ease: "power2.out" }, 0).to(q(".fm-rule"), { scaleY: 1, duration: 0.8, ease: "power2.inOut" }, 0.1);
    },
    { threshold: 0.08 },
  );

  return (
    <section
      id="parivar"
      ref={root}
      aria-labelledby="fm-title"
      className="relative overflow-hidden px-5 py-20 md:py-28"
      style={{ background: "radial-gradient(100% 60% at 50% 0%, #F7E4DC 0%, #F4E9D6 60%, #EFE0C6 100%)" }}
    >
      <div className="relative mx-auto max-w-4xl text-center">
        {/* invitation */}
        <p className="fm-rise eyebrow text-rose-deep">दावतनामा</p>
        <h2 ref={title} id="fm-title" aria-label={wedding.couple} className="fm-rise fm-title mt-4 font-display text-[clamp(2.1rem,7vw,3.4rem)] leading-[1.25] text-burgundy">
          <TypewriterText className="typewriter-first" text={wedding.coupleParts[0]} /> <span className="font-serif text-[0.7em] text-rose-deep"><TypewriterText className="typewriter-middle" text={wedding.coupleParts[1]} /></span> <TypewriterText className="typewriter-second" text={wedding.coupleParts[2]} />
        </h2>
        <div className="mx-auto mt-6 max-w-xl space-y-2 font-serif text-[clamp(1.05rem,3.8vw,1.25rem)] leading-relaxed text-ink/85">
          {INVITE.map((l) => (
            <p key={l} className="fm-rise">
              {l}
            </p>
          ))}
        </div>

        {/* families */}
        <div className="mt-14 grid items-start gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-12">
          <Side title="दुल्हन" person={wedding.bride.fullName} father={wedding.bride.father} mother={wedding.bride.mother} city={wedding.bride.city} tone="#f2a9bf" />
          <div className="fm-rule mx-auto hidden h-40 w-px origin-top bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:block" aria-hidden="true" />
          <svg viewBox="-10 -10 20 20" width="16" height="16" className="fm-rise mx-auto md:hidden" aria-hidden="true">
            <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
          </svg>
          <Side title="दूल्हा" person={wedding.groom.fullName} father={wedding.groom.father} mother={wedding.groom.mother} city={wedding.groom.city} tone="#c3d48f" />
        </div>

        <div className="mt-14">
          <p className="fm-rise font-serif text-[0.98rem] text-[#8A6530]">बुज़ुर्गों की दुआओं के साथ</p>
          <p className="fm-rise mt-1 font-serif text-[clamp(1.05rem,4vw,1.2rem)] text-ink/85">{wedding.grandparents}</p>
          <p ref={welcome} className="fm-rise fm-welcome mx-auto mt-8 max-w-lg font-display text-[clamp(1.4rem,5vw,1.9rem)] leading-[1.5] text-burgundy"><TypewriterText text="बेलिम ख़ानदान आपका तहे दिल से स्वागत करता है।" /></p>
        </div>

        {/* contacts */}
        <div id="sampark" className="mt-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#b8925a]" />
              <svg viewBox="-10 -10 20 20" width="12" height="12">
                <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
              </svg>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#b8925a]" />
            </div>
            <h3 className="fm-rise mt-3 font-display text-[clamp(1.7rem,6vw,2.3rem)] leading-[1.3] text-burgundy">संपर्क करें</h3>
            <ul className="mx-auto mt-6 grid max-w-4xl gap-3 sm:grid-cols-3">
              {wedding.contacts.map((p) => (
                <li key={p} className="fm-rise rounded-[22px] border border-gold/35 px-4 py-5 transition-colors hover:border-gold/60 hover:bg-gold/5">
                  <p className="flex items-center justify-center gap-2 font-sans text-[1.2rem] font-semibold leading-none tabular-nums text-plum">
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 text-gold" aria-hidden="true">
                      <path fill="currentColor" d={PHONE_ICON} />
                    </svg>
                    <span>{formatPhone(p)}</span>
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href={`tel:+91${p}`}
                      aria-label={`${formatPhone(p)} पर कॉल करें`}
                      title="कॉल करें"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-burgundy/25 px-2 font-serif text-[0.9rem] text-burgundy transition-colors hover:bg-burgundy/5 active:scale-[0.98]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                        <path fill="currentColor" d={PHONE_ICON} />
                      </svg>
                      कॉल करें
                    </a>
                    <a
                      href={`https://wa.me/91${p}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${formatPhone(p)} पर WhatsApp करें`}
                      title="WhatsApp करें"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#62e6a3]/35 px-2 font-serif text-[0.9rem] text-[#62e6a3] transition-colors hover:bg-[#62e6a3]/10 active:scale-[0.98]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                        <path fill="currentColor" d={WA_ICON} />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
