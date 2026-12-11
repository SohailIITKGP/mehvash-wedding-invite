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
 *  - Essential text is never hidden by a scene: builds only move text slightly;
 *    illustrations and ornaments are what fade and play.
 */
export function useScene(
  root: RefObject<HTMLElement | null>,
  build: (a: BuildArgs) => void | (() => void),
  { threshold = 0.3, track = false, ready = true }: { threshold?: number; track?: boolean; ready?: boolean } = {},
) {
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [state, setStateRaw] = useState<SceneState>("idle");
  // Re-rendering a component that holds a large SVG scene is costly on phones,
  // so the play state is only tracked (and re-renders) when a caller needs it.
  const trackRef = useRef(track);
  trackRef.current = track;
  const setState = useCallback((s: SceneState) => {
    if (trackRef.current) setStateRaw(s);
  }, []);
  const buildRef = useRef(build);
  buildRef.current = build;

  useEffect(() => {
    const el = root.current;
    if (!el || !ready) return; // the scene's artwork has not been mounted yet
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let extraCleanup: void | (() => void);
    let started = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, onComplete: () => setState("done") });
      extraCleanup = buildRef.current({ tl, q: gsap.utils.selector(el), el, reduce });
      tlRef.current = tl;
    }, el);

    const start = (finished = false) => {
      if (started || !tlRef.current) return;
      started = true;
      if (reduce || finished) {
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
          // start as soon as the scene meaningfully fills the screen (small phones
          // reach a % threshold late on tall sections, so a pixel rule also applies)
          if (e.isIntersecting && (e.intersectionRatio >= threshold || visiblePx >= vh * 0.32)) start();
          // scrolled past without ever settling in view (fast flick): show the finished frame
          else if (!e.isIntersecting && e.boundingClientRect.bottom < 0) start(true);
        }
      },
      { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, threshold, 0.4, 0.5, 0.75] },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (typeof extraCleanup === "function") extraCleanup();
      ctx.revert();
      tlRef.current = null;
    };
  }, [root, threshold, ready]);

  const replay = useCallback(() => {
    const tl = tlRef.current;
    if (!tl) return;
    setState("playing");
    tl.restart();
  }, []);

  return { state, replay, timeline: tlRef };
}
