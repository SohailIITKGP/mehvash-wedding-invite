"use client";

import { useEffect, useState } from "react";
import { ShareButton } from "./Actions";
import { wedding } from "@/lib/wedding";

const LINKS = [
  { id: "dulhan", label: "दुल्हन" },
  { id: "haldi", label: "हल्दी" },
  { id: "mehendi", label: "मेहंदी" },
  { id: "karyakram", label: "कार्यक्रम" },
  { id: "nikah", label: "निकाह" },
  { id: "sthan", label: "स्थान" },
  { id: "parivar", label: "परिवार" },
];

/**
 * Slim sticky header: hides while scrolling down (so it never covers a title),
 * comes back on scroll up, and marks the section currently on screen.
 */
export default function Nav({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // current-section indication
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const show = visible && (!hidden || open);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity,background-color,box-shadow] duration-500 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
        } ${
          // phones/tablets: always a solid ivory bar (legible over any decoration, no costly backdrop blur);
          // large screens: transparent over the hero, solid once scrolled
          solid
            ? "border-b border-[#d8bc86]/50 bg-[#fbf5ea]/[0.97] shadow-[0_8px_24px_-18px_rgba(43,21,48,0.5)]"
            : "border-b border-[#d8bc86]/50 bg-[#fbf5ea]/[0.97] shadow-[0_8px_24px_-18px_rgba(43,21,48,0.5)] lg:border-transparent lg:bg-transparent lg:shadow-none"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <a href="#top" className="flex items-center gap-2.5" aria-label={`${wedding.couple} — ऊपर जाएँ`}>
            <span className="grid h-10 w-10 shrink-0 place-items-center whitespace-nowrap rounded-full border border-gold/70 bg-[#fffaf1] font-display text-[0.78rem] leading-none text-plum">
              <span>
                म<span className="text-gold">·</span>म
              </span>
            </span>
            <span className="max-w-[22rem] text-wrap font-display text-[1rem] leading-tight text-[#2B1530]">
              मेहवश बेलिम <span className="font-serif text-[0.85rem] text-[#8E3B52]">हमराह</span> मोनू तंवर
            </span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="मुख्य">
            {LINKS.map((l) => {
              const on = active === l.id;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`relative rounded-full px-3 py-1.5 font-serif text-[0.95rem] transition-colors ${on ? "text-burgundy" : "text-plum/85 hover:text-plum"}`}
                >
                  {l.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-px origin-center bg-gold transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`} />
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-[#fffaf1] shadow-sm lg:hidden"
            aria-label="मेन्यू खोलें"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M4 8h16M8 13h8M4 18h16" stroke="#2b1530" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[55] flex flex-col bg-[radial-gradient(120%_80%_at_50%_0%,#fff9ef,#f4e9d6)] transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="मेन्यू"
        aria-hidden={!open}
        style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex h-14 items-center justify-between px-4">
          <span className="whitespace-nowrap font-display text-[1rem] text-[#2B1530]">{wedding.couple}</span>
          <button type="button" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="grid h-11 w-11 place-items-center rounded-full border border-gold/50" aria-label="मेन्यू बंद करें">
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="#2b1530" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-1 flex-col items-center justify-center gap-1" aria-label="मुख्य">
          {LINKS.map((l, i) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-[52px] items-center gap-3 px-6 font-display text-[1.75rem] leading-[1.3] transition-all duration-500 ${on ? "text-burgundy" : "text-plum"}`}
                style={{ transitionDelay: open ? `${i * 45}ms` : "0ms", transform: open ? "none" : "translateY(10px)", opacity: open ? 1 : 0 }}
              >
                <span className={`h-1.5 w-1.5 rotate-45 ${on ? "bg-burgundy" : "bg-gold/50"}`} />
                {l.label}
              </a>
            );
          })}
        </nav>
        <div className="flex justify-center pb-10">
          <ShareButton className="btn btn-plum" />
        </div>
      </div>
    </>
  );
}
