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

export function useTypewriterSequence(
  root: RefObject<HTMLElement | null>,
  firstSelector: string,
  secondSelector: string,
  thirdSelector: string,
  enabled = true,
  startDelay = 0.8,
) {
  useEffect(() => {
    const el = root.current;
    if (!el || !enabled) return;

    const groups = [firstSelector, secondSelector, thirdSelector].map((selector) =>
      Array.from(el.querySelectorAll(selector)),
    );
    if (groups.some((chars) => !chars.length)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = groups.flat();
    gsap.set(chars, { autoAlpha: 0 });
    let timeline: gsap.core.Timeline;
    const animateIn = (group: Element[]) => {
      timeline.to(group, { autoAlpha: 1, duration: 0.22, stagger: 0.4, ease: "power1.out" });
    };
    const animateOut = (group: Element[]) => {
      timeline.to([...group].reverse(), { autoAlpha: 0, duration: 0.16, stagger: 0.2, ease: "power1.in" });
    };

    timeline = gsap.timeline({
      paused: true,
      onComplete: () => timeline.play("alternate"),
    });
    groups.forEach(animateIn);
    timeline.addLabel("alternate");
    groups.forEach((group) => {
      timeline.to(group, { autoAlpha: 1, duration: 1.8, stagger: 0 });
      animateOut(group);
      animateIn(group);
    });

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
  }, [enabled, firstSelector, root, secondSelector, startDelay, thirdSelector]);
}

type TypewriterLoopOptions = {
  enabled?: boolean;
  startDelay?: number;
  holdDuration?: number;
  typingSpeed?: number;
  eraseSpeed?: number;
  repeatDelay?: number;
};

export function useTypewriterLoop(
  root: RefObject<HTMLElement | null>,
  selector: string,
  {
    enabled = true,
    startDelay = 0.8,
    holdDuration = 1.6,
    typingSpeed = 0.16,
    eraseSpeed = 0.1,
    repeatDelay = 0.8,
  }: TypewriterLoopOptions = {},
) {
  useEffect(() => {
    const el = root.current;
    if (!el || !enabled) return;

    const chars = Array.from(el.querySelectorAll(selector));
    if (!chars.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(chars, { autoAlpha: 0 });
    const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay });
    timeline
      .to(chars, { autoAlpha: 1, duration: 0.12, stagger: typingSpeed, ease: "power1.out" })
      .to(chars, { autoAlpha: 1, duration: holdDuration, stagger: 0 })
      .to([...chars].reverse(), { autoAlpha: 0, duration: 0.12, stagger: eraseSpeed, ease: "power1.in" });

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
  }, [enabled, eraseSpeed, holdDuration, repeatDelay, root, selector, startDelay, typingSpeed]);
}
