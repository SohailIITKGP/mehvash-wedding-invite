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

  return null;
}
