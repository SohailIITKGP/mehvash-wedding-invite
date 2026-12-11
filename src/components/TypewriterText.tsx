"use client";

import gsap from "gsap";
import { useEffect, type RefObject } from "react";

export function TypewriterText({ text, className }: { text: string; className?: string }) {
  const Segmenter = Intl.Segmenter;
  const clusters = Segmenter
    ? Array.from(new Segmenter("hi", { granularity: "grapheme" }).segment(text), ({ segment }) => segment)
    : [text];

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {clusters.map((cluster, index) => (
          <span className="typewriter-char" key={`${index}-${cluster}`}>
            {cluster}
          </span>
        ))}
      </span>
    </span>
  );
}

export function typewriterChars(tl: gsap.core.Timeline, chars: Element[], at = 0, speed = 0.045) {
  if (!chars.length) return;
  gsap.set(chars, { autoAlpha: 0 });
  tl.to(chars, { autoAlpha: 1, duration: 0.01, stagger: speed, ease: "none" }, at);
}

export function useTypewriterPair(
  root: RefObject<HTMLElement | null>,
  firstSelector: string,
  secondSelector: string,
  enabled = true,
  startDelay = 0.8,
) {
  useEffect(() => {
    const el = root.current;
    if (!el || !enabled) return;

    const first = Array.from(el.querySelectorAll(firstSelector));
    const second = Array.from(el.querySelectorAll(secondSelector));
    if (!first.length || !second.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = [...first, ...second];
    gsap.set(chars, { autoAlpha: 0 });
    let timeline: gsap.core.Timeline;
    const animateIn = (chars: Element[]) => {
      timeline.to(chars, { autoAlpha: 1, duration: 0.22, stagger: 0.4, ease: "power1.out" });
    };
    const animateOut = (chars: Element[]) => {
      timeline.to([...chars].reverse(), { autoAlpha: 0, duration: 0.16, stagger: 0.2, ease: "power1.in" });
    };

    timeline = gsap.timeline({
      paused: true,
      onComplete: () => timeline.play("alternate"),
    });
    animateIn(first);
    animateIn(second);
    timeline.addLabel("alternate");
    timeline.to(first, { autoAlpha: 1, duration: 1.8, stagger: 0 });
    animateOut(first);
    animateIn(first);
    timeline.to(second, { autoAlpha: 1, duration: 1.8, stagger: 0 });
    animateOut(second);
    animateIn(second);

    let startTimer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.clearTimeout(startTimer);
        startTimer = window.setTimeout(() => timeline.play(), startDelay * 1000);
      } else {
        window.clearTimeout(startTimer);
        timeline.pause(0);
        gsap.set(chars, { autoAlpha: 0 });
      }
    }, { threshold: 0.05 });
    observer.observe(el);

    return () => {
      window.clearTimeout(startTimer);
      observer.disconnect();
      timeline.kill();
      gsap.set(chars, { clearProps: "visibility,opacity" });
    };
  }, [enabled, firstSelector, root, secondSelector, startDelay]);
}

export function useTypewriterLoop(
  root: RefObject<HTMLElement | null>,
  selector: string,
  enabled = true,
  startDelay = 0.8,
) {
  useEffect(() => {
    const el = root.current;
    if (!el || !enabled) return;

    const chars = Array.from(el.querySelectorAll(selector));
    if (!chars.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(chars, { autoAlpha: 0 });
    const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 });
    timeline
      .to(chars, { autoAlpha: 1, duration: 0.12, stagger: 0.16, ease: "power1.out" })
      .to(chars, { autoAlpha: 1, duration: 1.6, stagger: 0 })
      .to([...chars].reverse(), { autoAlpha: 0, duration: 0.12, stagger: 0.1, ease: "power1.in" });

    let startTimer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.clearTimeout(startTimer);
        startTimer = window.setTimeout(() => timeline.play(), startDelay * 1000);
      } else {
        window.clearTimeout(startTimer);
        timeline.pause(0);
        gsap.set(chars, { autoAlpha: 0 });
      }
    }, { threshold: 0.1 });
    observer.observe(el);

    return () => {
      window.clearTimeout(startTimer);
      observer.disconnect();
      timeline.kill();
      gsap.set(chars, { clearProps: "visibility,opacity" });
    };
  }, [enabled, root, selector, startDelay]);
}
