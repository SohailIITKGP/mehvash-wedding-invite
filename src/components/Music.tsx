"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

/**
 * Background music with gentle fades.
 * Uses Web Audio (GainNode) when available so fades also work on iOS, where
 * HTMLMediaElement.volume is read-only. Falls back to element volume otherwise.
 */
const SRC = "/audio/bdb179b1-7f7b-47b1-8e4c-1b6572c013a2.mp3";
const TARGET = 0.3; // keep the upbeat theme soft under the invitation

type Ctx = {
  playing: boolean;
  start: () => void;
  toggle: () => void;
  ready: boolean;
};
const MusicCtx = createContext<Ctx>({ playing: false, start: () => {}, toggle: () => {}, ready: false });
export const useMusic = () => useContext(MusicCtx);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const rafRef = useRef<number>(0);
  const wantRef = useRef(false); // user intent (survives tab switches)
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const a = new Audio();
    a.src = SRC;
    a.loop = true;
    a.preload = "auto";
    a.setAttribute("playsinline", "");
    a.crossOrigin = "anonymous";
    const onReady = () => setReady(true);
    a.addEventListener("canplaythrough", onReady);
    audioRef.current = a;

    const onVis = () => {
      const el = audioRef.current;
      if (!el) return;
      if (document.hidden) {
        el.pause();
      } else if (wantRef.current) {
        ctxRef.current?.resume().catch(() => {});
        el.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      a.removeEventListener("canplaythrough", onReady);
      a.pause();
      a.src = "";
      ctxRef.current?.close().catch(() => {});
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const ensureGraph = useCallback(() => {
    const a = audioRef.current;
    if (!a || ctxRef.current) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const src = ctx.createMediaElementSource(a);
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(ctx.destination);
      ctxRef.current = ctx;
      gainRef.current = gain;
    } catch {
      ctxRef.current = null;
      gainRef.current = null;
    }
  }, []);

  const fadeTo = useCallback((to: number, seconds: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    cancelAnimationFrame(rafRef.current);
    const g = gainRef.current;
    const ctx = ctxRef.current;
    if (g && ctx) {
      const now = ctx.currentTime;
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(g.gain.value, now);
      g.gain.linearRampToValueAtTime(to, now + seconds);
      if (done) window.setTimeout(done, seconds * 1000 + 30);
      return;
    }
    // Fallback: element volume
    const from = a.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / (seconds * 1000));
      a.volume = from + (to - from) * k;
      if (k < 1) rafRef.current = requestAnimationFrame(step);
      else done?.();
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  /** Must be called from a user gesture (click / tap). */
  const start = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    ensureGraph();
    ctxRef.current?.resume().catch(() => {});
    if (!gainRef.current) a.volume = 0;
    wantRef.current = true;
    a.play()
      .then(() => {
        setPlaying(true);
        fadeTo(TARGET, 3.5);
      })
      .catch(() => {
        wantRef.current = false;
        setPlaying(false);
      });
  }, [ensureGraph, fadeTo]);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (wantRef.current && !a.paused) {
      wantRef.current = false;
      setPlaying(false);
      fadeTo(0, 0.9, () => {
        if (!wantRef.current) a.pause();
      });
    } else {
      start();
    }
  }, [fadeTo, start]);

  return <MusicCtx.Provider value={{ playing, start, toggle, ready }}>{children}</MusicCtx.Provider>;
}

export function MusicToggle({ visible }: { visible: boolean }) {
  const { playing, toggle } = useMusic();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "संगीत बंद करें" : "संगीत चलाएँ"}
      title={playing ? "संगीत बंद करें" : "संगीत चलाएँ"}
      className={`fixed z-50 grid h-12 w-12 place-items-center sm:h-14 sm:w-14 rounded-full border border-gold/60 bg-plum/90 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.6)] transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"
      }`}
      style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <span className="absolute inset-1 rounded-full border border-gold/25" />
      {playing && <span className="absolute inset-0 animate-ping rounded-full border border-gold/30 [animation-duration:2.8s]" />}
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        {/* a small stylised shehnai-like bell with sound bars */}
        <g fill="none" stroke="#EAD7B3" strokeWidth="1.6" strokeLinecap="round">
          {playing ? (
            <>
              <path d="M8 12 v8" className="origin-center animate-[eq_1.1s_ease-in-out_infinite]" />
              <path d="M13 8 v16" className="origin-center animate-[eq_0.9s_ease-in-out_infinite_0.2s]" />
              <path d="M18 10 v12" className="origin-center animate-[eq_1.3s_ease-in-out_infinite_0.1s]" />
              <path d="M23 13 v6" className="origin-center animate-[eq_1s_ease-in-out_infinite_0.3s]" />
            </>
          ) : (
            <>
              <path d="M8 15 v2 M13 15 v2 M18 15 v2 M23 15 v2" />
              <path d="M6 26 L26 6" stroke="#C98694" />
            </>
          )}
        </g>
      </svg>
      <style>{`@keyframes eq{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}`}</style>
    </button>
  );
}
