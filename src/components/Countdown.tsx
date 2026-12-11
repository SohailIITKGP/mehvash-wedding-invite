"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";

const TARGET = new Date(wedding.nikahStartsAt).getTime();

function diff(now: number) {
  const ms = Math.max(0, TARGET - now);
  return {
    done: ms === 0,
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms / 3600000) % 24),
    m: Math.floor((ms / 60000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

/** Compact countdown to the Nikah (27 Dec 2026, 8:00 PM IST). */
export default function Countdown({ className = "" }: { className?: string }) {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => {
    const tick = () => setT(diff(Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (t?.done)
    return (
      <p className={`mx-auto max-w-md font-serif text-[clamp(1.05rem,4vw,1.25rem)] leading-relaxed text-ivory/90 ${className}`}>
        शादी के इस खास मौके में शामिल होने के लिए शुक्रिया।
      </p>
    );

  const units: [number | null, string][] = [
    [t ? t.d : null, "दिन"],
    [t ? t.h : null, "घंटे"],
    [t ? t.m : null, "मिनट"],
    [t ? t.s : null, "सेकंड"],
  ];
  return (
    <div className={`flex justify-center divide-x divide-champagne/25 ${className}`} role="timer" aria-live="off" aria-label="निकाह तक बाकी समय">
      {units.map(([v, label]) => (
        <div key={label} className="px-[clamp(0.7rem,3.6vw,1.8rem)] text-center">
          <span className="block font-latin text-[clamp(2rem,8vw,3.2rem)] font-medium leading-none tabular-nums text-champagne">
            {v === null ? "--" : String(v).padStart(2, "0")}
          </span>
          <span className="mt-2 block font-serif text-[0.92rem] text-ivory/65">{label}</span>
        </div>
      ))}
    </div>
  );
}
