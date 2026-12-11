"use client";

import { memo, useEffect, useState } from "react";
import { MusicProvider, MusicToggle } from "./Music";
import { RevealedCtx } from "@/lib/useNear";
import Opening from "./Opening";
import Nav from "./Nav";
import Hero from "./Hero";
import BrideCelebration from "./BrideCelebration";
import Haldi from "./Haldi";
import Mehendi from "./Mehendi";
import Events from "./Events";
import Nikah from "./Nikah";
import Venue from "./Venue";
import Family from "./Family";
import Finale from "./Finale";

/** Everything below the hero. Memoized: revealing the site must not re-render these heavy scenes. */
const Story = memo(function Story() {
  return (
    <>
      <BrideCelebration />
      <Haldi />
      <Mehendi />
      <Events />
      <Nikah />
      <Venue />
      <Family />
      <Finale />
    </>
  );
});

export default function WeddingExperience() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    // the entrance plays on every fresh load / refresh: clear any old flag from V2
    try {
      localStorage.removeItem("mm-wedding-opened");
    } catch {}
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !revealed);
  }, [revealed]);

  return (
    <MusicProvider>
      {!revealed && <Opening onDone={() => setRevealed(true)} />}
      <Nav visible={revealed} />
      <main>
        <Hero revealed={revealed} />
        <RevealedCtx.Provider value={revealed}>
          <Story />
        </RevealedCtx.Provider>
      </main>
      <MusicToggle visible={revealed} />
    </MusicProvider>
  );
}
