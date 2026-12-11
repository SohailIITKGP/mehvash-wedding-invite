"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useScene } from "@/lib/useScene";
import { petalRing } from "@/lib/svg";
import { wedding, type WeddingEvent } from "@/lib/wedding";
import { TypewriterText, useTypewriterLoop } from "./TypewriterText";

const ACCENT: Record<WeddingEvent["id"], string> = {
  haldi: "#C9962B",
  mehendi: "#66763F",
  daawat: "#A65E6C",
  nikah: "#6E1F33",
};

/** Events grouped by date — same-day ceremonies share one date block, in no implied order. */
const days: WeddingEvent[][] = wedding.events.reduce<WeddingEvent[][]>((acc, ev) => {
  const last = acc[acc.length - 1];
  if (last && last[0].date === ev.date) last.push(ev);
  else acc.push([ev]);
  return acc;
}, []);

export default function Events() {
  const root = useRef<HTMLElement>(null);
  useTypewriterLoop(root, ".ev-type .typewriter-char", {
    startDelay: 0.8,
    holdDuration: 15,
    typingSpeed: 0.035,
    eraseSpeed: 0.008,
    repeatDelay: 0.5,
  });

  useScene(
    root,
    ({ tl, q }) => {
      gsap.set(q(".ev-head > *"), { y: 10 });
      gsap.set(q(".ev-row"), { y: 14 });
      gsap.set(q(".ev-rule"), { scaleX: 0, transformOrigin: "0 50%" });
      tl.to(q(".ev-head > *"), { y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, 0)
        .to(q(".ev-rule"), { scaleX: 1, duration: 1.2, stagger: 0.18, ease: "power2.inOut" }, 0.3)
        .to(q(".ev-row"), { y: 0, duration: 0.55, stagger: 0.06, ease: "power2.out" }, 0.05);
    },
    { threshold: 0.1 },
  );

  return (
    <section id="karyakram" ref={root} aria-label="शादी के कार्यक्रम" className="relative overflow-hidden bg-ivory paper py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="ev-head text-center">
          <p className="eyebrow text-rose-deep"><TypewriterText className="ev-type" text="कार्यक्रम" /></p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,7.5vw,3.8rem)] leading-[1.2] text-plum"><TypewriterText className="ev-type" text="शादी के कार्यक्रम" /></h2>
        </div>

        <ol className="mt-12 md:mt-16">
          {days.map((group) => {
            const [num, ...rest] = group[0].date.split(" ");
            const month = rest[0];
            const lead = ACCENT[group[0].id];
            return (
              <li key={group[0].date} className="relative">
                <div className="ev-rule h-px w-full bg-gradient-to-r from-gold/70 via-gold/30 to-transparent" />
                <div className="ev-row grid grid-cols-[4.2rem_1fr] gap-x-4 py-7 sm:grid-cols-[6rem_1fr] sm:gap-x-8 md:py-9">
                  <div className="pt-1 text-center">
                    <span className="block font-latin text-[clamp(2.8rem,9vw,4.4rem)] font-medium leading-none" style={{ color: lead }}>
                      <TypewriterText className="ev-type" text={num} />
                    </span>
                    <span className="mt-1 block font-serif text-[0.9rem] text-ink/75"><TypewriterText className="ev-type" text={month} /></span>
                  </div>
                  <div className="min-w-0 divide-y divide-gold/20">
                    {group.map((ev) => (
                      <article key={ev.id} className="grid gap-x-8 py-1 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:items-center [&:not(:first-child)]:pt-6 [&:not(:last-child)]:pb-6">
                        <div className="min-w-0">
                          <h3 className="flex items-center gap-2 font-display text-[clamp(1.5rem,5vw,2.2rem)] leading-[1.25] text-plum">
                            <svg viewBox="-10 -10 20 20" width="12" height="12" aria-hidden="true" className="shrink-0">
                              <path d={petalRing(4, 0, 9, 4)} fill={ACCENT[ev.id]} />
                            </svg>
                            <TypewriterText className="ev-type" text={ev.name} />
                          </h3>
                          <p className="mt-1 font-serif text-[1rem] text-ink/75"><TypewriterText className="ev-type" text={ev.note} /></p>
                          {ev.venue && (
                            <p className="mt-3 inline-block border-l-2 pl-3 font-serif text-[1.02rem] leading-snug text-burgundy" style={{ borderColor: ACCENT[ev.id] }}>
                              <TypewriterText className="ev-type" text={`${ev.venue.name}, ${ev.venue.area}`} />
                            </p>
                          )}
                        </div>
                        <p className="mt-3 font-serif text-[1.05rem] text-ink/85 sm:mt-0 sm:text-right">
                          <span className="inline sm:block"><TypewriterText className="ev-type" text={ev.day} /></span>
                          {ev.time && (
                            <>
                              <span className="px-2 text-gold sm:hidden" aria-hidden="true">|</span>
                              <span className="inline sm:block" style={{ color: ACCENT[ev.id] }}>
                                <TypewriterText className="ev-type" text={ev.time} />
                              </span>
                            </>
                          )}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
          <li aria-hidden="true">
            <div className="ev-rule h-px w-full bg-gradient-to-r from-gold/70 via-gold/30 to-transparent" />
          </li>
        </ol>
      </div>
    </section>
  );
}
