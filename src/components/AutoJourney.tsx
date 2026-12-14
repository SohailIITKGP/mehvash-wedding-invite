"use client";

import { useEffect, useRef, useState } from "react";

const STOPS = ["top", "dulhan", "haldi", "mehendi", "karyakram", "nikah", "sthan", "parivar", "sampark", "jashn"];
const STOP_DURATION = 12_000;
const RESUME_DELAY = 3_500;

function currentStopIndex() {
  const center = window.innerHeight / 2;
  let closest = 0;
  let distance = Number.POSITIVE_INFINITY;
  let closestHeight = Number.POSITIVE_INFINITY;

  STOPS.forEach((id, index) => {
    const element = document.getElementById(id);
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const nextDistance = center < bounds.top ? bounds.top - center : center > bounds.bottom ? center - bounds.bottom : 0;
    if (nextDistance < distance || (nextDistance === distance && bounds.height < closestHeight)) {
      distance = nextDistance;
      closestHeight = bounds.height;
      closest = index;
    }
  });
  return closest;
}

export default function AutoJourney({ visible }: { visible: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);
  const frame = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const pausedByUser = useRef(false);
  const optedIn = useRef(false);

  useEffect(() => {
    if (!visible) return;
    optedIn.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(optedIn.current);
  }, [visible]);

  useEffect(() => {
    const resumeAfterIdle = () => {
      setPlaying(false);
      if (!optedIn.current || pausedByUser.current) return;
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        resumeTimer.current = null;
        setActive(currentStopIndex());
        setPlaying(true);
      }, RESUME_DELAY);
    };
    const updateActive = () => {
      frame.current = null;
      setActive(currentStopIndex());
    };
    const onScroll = () => {
      if (frame.current === null) frame.current = window.requestAnimationFrame(updateActive);
      if (resumeTimer.current !== null) resumeAfterIdle();
    };
    const onUserIntent = (event: Event) => {
      if (event.type === "keydown") {
        const key = (event as KeyboardEvent).key;
        if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(key)) return;
      }
      resumeAfterIdle();
    };
    const onAnchorNavigation = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest("[data-auto-journey]") && target?.closest('a[href^="#"], button')) resumeAfterIdle();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onUserIntent, { passive: true });
    window.addEventListener("touchstart", onUserIntent, { passive: true });
    window.addEventListener("touchmove", onUserIntent, { passive: true });
    window.addEventListener("keydown", onUserIntent);
    document.addEventListener("click", onAnchorNavigation, true);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onUserIntent);
      window.removeEventListener("touchstart", onUserIntent);
      window.removeEventListener("touchmove", onUserIntent);
      window.removeEventListener("keydown", onUserIntent);
      document.removeEventListener("click", onAnchorNavigation, true);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!visible || !playing) return;
    const timer = window.setTimeout(() => {
      const current = currentStopIndex();
      const next = Math.min(current + 1, STOPS.length - 1);
      setActive(current);
      if (next === current) {
        pausedByUser.current = true;
        setPlaying(false);
        return;
      }
      document.getElementById(STOPS[next])?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      });
    }, STOP_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, playing, visible]);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-pressed={playing}
      aria-label={playing ? "ऑटो-स्क्रॉल रोकें" : "ऑटो-स्क्रॉल शुरू करें"}
      data-auto-journey
      onClick={() => {
        const next = !playing;
        if (next) {
          optedIn.current = true;
          setActive(currentStopIndex());
        }
        pausedByUser.current = !next;
        if (resumeTimer.current !== null) {
          window.clearTimeout(resumeTimer.current);
          resumeTimer.current = null;
        }
        setPlaying(next);
      }}
      className="fixed bottom-4 left-4 z-50 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#d9b7ff]/35 bg-[#1a1025]/95 px-4 font-serif text-sm text-[#fff4e8] shadow-[0_12px_36px_-14px_rgba(0,0,0,0.8)] backdrop-blur-md transition hover:border-[#f0c77a]/80 hover:bg-[#281734]"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))", left: "max(1rem, env(safe-area-inset-left))" }}
    >
      <span className={`grid h-7 w-7 place-items-center rounded-full ${playing ? "bg-[#f0c77a] text-[#211127]" : "bg-[#b57be8] text-[#1a1025]"}`} aria-hidden="true">
        {playing ? (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M5 3h2.5v10H5zm4.5 0H12v10H9.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M5 3.2v9.6L13 8z" />
          </svg>
        )}
      </span>
      <span>{playing ? "ऑटो टूर चल रहा है" : "ऑटो टूर शुरू करें"}</span>
      <span className="tabular-nums text-[#e9c98e]">{active + 1}/{STOPS.length}</span>
    </button>
  );
}
