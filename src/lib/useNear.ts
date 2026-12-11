"use client";

import { createContext, startTransition, useContext, useEffect, useState, type RefObject } from "react";

/** True once the visitor has passed the opening (set by WeddingExperience). */
export const RevealedCtx = createContext(false);

/**
 * Progressive mounting for heavy illustrations.
 * Big SVG scenes are not server-rendered (they made the first HTML ~1 MB and
 * blocked the first tap while React hydrated thousands of nodes). They mount on
 * the client once the opening is done AND the section is within ~1.5 screens.
 * Text around them is always server-rendered and readable immediately.
 */
export function useNear(ref: RefObject<HTMLElement | null>, rootMargin = "150% 0px") {
  const revealed = useContext(RevealedCtx);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near || !revealed) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
          io.disconnect();
          // low priority: mount in an idle moment, as an interruptible transition,
          // so it never competes with the hero settling or with a scroll
          const go = () => startTransition(() => setNear(true));
          const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
          if (ric) ric(go, { timeout: 700 });
          else window.setTimeout(go, 120);
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, near, revealed, rootMargin]);
  return near;
}
