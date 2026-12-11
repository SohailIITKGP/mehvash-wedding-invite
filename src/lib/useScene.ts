"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";

export type SceneState = "idle" | "playing" | "done";

type BuildArgs = {
  tl: gsap.core.Timeline;
  /** scoped selector */
  q: (sel: string) => Element[];
  el: HTMLElement;
  reduce: boolean;
};

/**
 * Time-based cinematic scenes.
 *  - The timeline is built paused.
 *  - When the section becomes visible it plays ONCE, on its own clock
 *    (scrolling never scrubs or pins anything).
 *  - Continuous CSS loops inside the scene are paused while it is off-screen
 *    (`.scene-off` class) to save battery on phones.
 *  - Reduced-motion users get the final composition immediately.
 */
export function useScene(
  root: RefObject<HTMLElement | null>,
  build: (a: BuildArgs) => void | (() => void),
  { threshold = 0.3 }: { threshold?: number } = {},
) {
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [state, setState] = useState<SceneState>("idle");
  const buildRef = useRef(build);
  buildRef.current = build;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let extraCleanup: void | (() => void);
    let started = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, onComplete: () => setState("done") });
      extraCleanup = buildRef.current({ tl, q: gsap.utils.selector(el), el, reduce });
      tlRef.current = tl;
    }, el);

    const start = () => {
      if (started || !tlRef.current) return;
      started = true;
      if (reduce) {
        tlRef.current.progress(1).pause();
        setState("done");
      } else {
        setState("playing");
        tlRef.current.play(0);
      }
    };

    el.classList.add("scene-off");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          el.classList.toggle("scene-off", !e.isIntersecting);
          const vh = window.innerHeight || 1;
          const visiblePx = e.intersectionRect.height;
          // start when a good part of the scene (or of the screen) is filled by it
          if (e.isIntersecting && (e.intersectionRatio >= threshold || visiblePx >= vh * 0.55)) start();
        }
      },
      { threshold: [0, 0.1, 0.2, threshold, 0.5, 0.75] },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (typeof extraCleanup === "function") extraCleanup();
      ctx.revert();
      tlRef.current = null;
    };
  }, [root, threshold]);

  const replay = useCallback(() => {
    const tl = tlRef.current;
    if (!tl) return;
    setState("playing");
    tl.restart();
  }, []);

  return { state, replay, timeline: tlRef };
}
