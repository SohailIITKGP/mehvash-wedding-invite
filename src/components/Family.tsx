"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { petalRing } from "@/lib/svg";
import { formatPhone, wedding } from "@/lib/wedding";
import { PHONE_ICON, WA_ICON } from "./icons";

const INVITE = [
  "हमारे परिवार में खुशियों का एक खास मौका आने वाला है।",
  "इस खुशी के मौके पर आप सपरिवार शामिल होकर हमारी खुशियाँ बढ़ाएँ।",
  "आपकी मौजूदगी और दुआएँ हमारे लिए बहुत खास हैं।",
];

function Side({ title, person, parents, city, tone }: { title: string; person: string; parents: string; city: string; tone: string }) {
  return (
    <div className="fm-rise text-center">
      <p className="font-serif text-[0.95rem]" style={{ color: tone }}>
        {title}
      </p>
      <p className="mt-2 font-display text-[clamp(1.8rem,6.5vw,2.5rem)] leading-[1.25] text-plum">{person}</p>
      <p className="mt-3 font-serif text-[clamp(1.05rem,3.8vw,1.2rem)] text-ink/85">{parents}</p>
      <p className="mt-1 font-serif text-[0.98rem] text-[#5A4450]">{city}</p>
    </div>
  );
}

export default function Family() {
  const root = useRef<HTMLElement>(null);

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
        <h2 id="fm-title" className="fm-rise mt-4 font-display text-[clamp(2.1rem,7vw,3.4rem)] leading-[1.25] text-burgundy">
          {wedding.coupleParts[0]} <span className="font-serif text-[0.7em] text-rose-deep">{wedding.coupleParts[1]}</span> {wedding.coupleParts[2]}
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
          <Side title="दुल्हन" person={wedding.bride.fullName} parents={wedding.brideFamily} city={wedding.bride.city} tone="#8E3B52" />
          <div className="fm-rule mx-auto hidden h-40 w-px origin-top bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:block" aria-hidden="true" />
          <svg viewBox="-10 -10 20 20" width="16" height="16" className="fm-rise mx-auto md:hidden" aria-hidden="true">
            <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
          </svg>
          <Side title="दूल्हा" person={wedding.groom.fullName} parents={wedding.groomFamily} city={wedding.groom.city} tone="#4F5C2E" />
        </div>

        <div className="mt-14">
          <p className="fm-rise font-serif text-[0.98rem] text-[#8A6530]">बुज़ुर्गों की दुआओं के साथ</p>
          <p className="fm-rise mt-1 font-serif text-[clamp(1.05rem,4vw,1.2rem)] text-ink/85">{wedding.grandparents}</p>
          <p className="fm-rise mx-auto mt-8 max-w-lg font-display text-[clamp(1.4rem,5vw,1.9rem)] leading-[1.5] text-burgundy">आपका दिल से स्वागत है।</p>
        </div>

        {/* contacts — clean cards: legible number, two equal, high-contrast actions */}
        <div id="sampark" className="mt-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl rounded-[28px] border border-gold/45 bg-[linear-gradient(160deg,rgba(251,245,234,0.82),rgba(244,233,214,0.9))] px-3 py-8 shadow-[0_24px_54px_-42px_rgba(43,21,48,0.5)] sm:px-8 md:py-10">
            <div className="flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#b8925a]" />
              <svg viewBox="-10 -10 20 20" width="12" height="12">
                <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
              </svg>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#b8925a]" />
            </div>
            <h3 className="fm-rise mt-3 font-display text-[clamp(1.7rem,6vw,2.3rem)] leading-[1.3] text-burgundy">संपर्क करें</h3>
            <ul className="mt-6 grid gap-3.5 sm:gap-4 md:grid-cols-3">
              {wedding.contacts.map((p) => (
                <li key={p} className="fm-rise rounded-[22px] border border-gold/35 bg-[#FBF5EA]/65 px-3 py-5 shadow-[0_12px_26px_-22px_rgba(43,21,48,0.55)] sm:px-4">
                  <p className="flex items-center justify-center gap-2 font-sans text-[1.45rem] font-semibold leading-none tabular-nums text-plum">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream/75">
                      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] text-gold" aria-hidden="true">
                        <path fill="currentColor" d={PHONE_ICON} />
                      </svg>
                    </span>
                    <span>{formatPhone(p)}</span>
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <a
                      href={`tel:+91${p}`}
                      aria-label={`${formatPhone(p)} पर कॉल करें`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-burgundy/20 bg-burgundy px-2 font-sans text-[0.95rem] font-medium text-ivory shadow-[0_7px_16px_-11px_rgba(110,31,51,0.8)] transition-[transform,background-color,box-shadow] hover:bg-[#5a1829] active:scale-[0.98]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
                        <path fill="currentColor" d={PHONE_ICON} />
                      </svg>
                      कॉल करें
                    </a>
                    <a
                      href={`https://wa.me/91${p}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${formatPhone(p)} पर WhatsApp करें`}
                      className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-[#56664C]/20 bg-[#56664C] px-2 font-sans text-[0.95rem] font-medium text-ivory shadow-[0_7px_16px_-11px_rgba(43,60,37,0.7)] transition-[transform,background-color,box-shadow] hover:bg-[#46553D] active:scale-[0.98]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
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
