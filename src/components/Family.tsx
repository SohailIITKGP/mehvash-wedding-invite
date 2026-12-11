"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { petalRing } from "@/lib/svg";
import { formatPhone, wedding } from "@/lib/wedding";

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
      <p className="mt-1 font-serif text-[0.98rem] text-ink/60">{city}</p>
    </div>
  );
}

export default function Family() {
  const root = useRef<HTMLElement>(null);

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".fm-rise"), { opacity: 0, y: 20 });
      gsap.set(q(".fm-rule"), { scaleY: 0 });
      tl.to(q(".fm-rise"), { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" }, 0).to(q(".fm-rule"), { scaleY: 1, duration: 1.2, ease: "power2.inOut" }, 0.4);
    },
    { threshold: 0.15 },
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
          <Side title="दुल्हन" person={wedding.bride.fullName} parents={wedding.brideFamily} city={wedding.bride.city} tone="#A65E6C" />
          <div className="fm-rule mx-auto hidden h-40 w-px origin-top bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:block" aria-hidden="true" />
          <svg viewBox="-10 -10 20 20" width="16" height="16" className="fm-rise mx-auto md:hidden" aria-hidden="true">
            <path d={petalRing(4, 0, 9, 4)} fill="#B8925A" />
          </svg>
          <Side title="दूल्हा" person={wedding.groom.fullName} parents={wedding.groomFamily} city={wedding.groom.city} tone="#66763F" />
        </div>

        <div className="mt-14">
          <p className="fm-rise font-serif text-[0.98rem] text-gold">बुज़ुर्गों की दुआओं के साथ</p>
          <p className="fm-rise mt-1 font-serif text-[clamp(1.05rem,4vw,1.2rem)] text-ink/85">{wedding.grandparents}</p>
          <p className="fm-rise mx-auto mt-8 max-w-lg font-display text-[clamp(1.4rem,5vw,1.9rem)] leading-[1.5] text-burgundy">आपका दिल से स्वागत है।</p>
        </div>

        {/* contacts */}
        <div id="sampark" className="mt-16 scroll-mt-24 border-t border-gold/30 pt-12">
          <h3 className="fm-rise font-display text-[clamp(1.7rem,6vw,2.3rem)] leading-[1.3] text-plum">संपर्क करें</h3>
          <ul className="mt-6 divide-y divide-gold/25">
            {wedding.contacts.map((p) => (
              <li key={p} className="fm-rise flex flex-wrap items-center justify-between gap-3 py-4 text-left">
                <a href={`tel:+91${p}`} className="font-latin text-[1.6rem] font-semibold tabular-nums tracking-wider text-plum" aria-label={`कॉल करें ${p}`}>
                  {formatPhone(p)}
                </a>
                <div className="flex gap-2">
                  <a href={`tel:+91${p}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-plum px-4 font-serif text-[0.95rem] text-ivory">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                      <path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" />
                    </svg>
                    कॉल करें
                  </a>
                  <a
                    href={`https://wa.me/91${p}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-mehendi/60 px-4 font-serif text-[0.95rem] text-mehendi"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8a11.4 11.4 0 0 1-4.4-3.9c-.3-.5-1.1-1.6-1.1-3s.7-2.1 1-2.4a1 1 0 0 1 .8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.5Z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
