# मेहवश हमराह मोनू — Wedding Website

This is a cinematic, mobile-first wedding invitation from the bride's family for
**मेहवश बेलिम & मोनू तंवर** (रविवार, 27 दिसंबर 2026 · बीकानेर, राजस्थान).
It is built with Next.js, GSAP and hand-built SVG illustrations, and it deploys
to Vercel as is.

---

## Final version: what changed from V3

- **New Haldi section** (`#haldi`, between the bride and Mehendi). It is a sunlit heritage courtyard with turmeric silk drapes, a marigold flower wall in a cusped arch, floral jhoomars, a marigold fringe, brass bowls of haldi and floating flowers, sage planters and an original seated bride in yellow with flower jewellery. It plays once by itself when it comes into view:
  1. the sun rises and the camera pulls back;
  2. drapes fall and the flower wall blooms;
  3. the bride appears;
  4. the scene settles and the text appears: **हल्दी · 24 दिसंबर 2026 | गुरुवार** · “रंग, रौनक और अपनों की मुस्कानें।”

  No time is shown, because none is confirmed yet.
- **Timeline.** There are five ceremonies, grouped by date. रस्म-ए-बात (दोपहर 3:00 बजे) and हल्दी (no time) share 24 दिसंबर without implying which comes first. Then मेहंदी (25 दिसंबर, शाम 6:00 बजे), दावत-ए-आम (27 दिसंबर, शाम 6:00 बजे) and सुन्नत-ए-निकाह (27 दिसंबर, रात 8:00 बजे).
- **Bride section.** The section shows the label “दुल्हन”, the heading “मेहवश” and the new welcome text. The name/city line was removed.
- **Baraat removed completely.** The scene, its characters, the dhol audio layer and the nav link are gone.
- **Venue.** There is exactly **one** Maps button on the whole site, “लोकेशन देखें”, and it points to the exact venue coordinates. “रास्ता देखें” was removed. The timeline shows the Daawat venue as plain text.
- **Calendar removed.** The button, the `.ics` route and its code are gone. The countdown and the share button remain.
- **Footer.** It reads “मेहवश के परिवार की ओर से, प्यार के साथ”, followed by plain-text “Developed by Konnsept LLP” and an adjacent WhatsApp icon button (no phone number).
- **Kept as before:**
  - the cinematic opening (it plays on every load and has only “आगे देखें”);
  - the hero with its scroll cue;
  - the Mehendi and Nikah scenes;
  - the background music, the menu bar and sharing.

## Page order

1. Opening
2. Hero (मेहवश हमराह मोनू)
3. दुल्हन (मेहवश)
4. हल्दी
5. मेहंदी
6. शादी के कार्यक्रम
7. निकाह
8. स्थान
9. परिवार
10. Closing and credit

Every scene plays automatically, once, when it comes into view. Nothing is pinned or scrubbed. Each scene stays on its final frame and has a small “दोबारा देखें” replay button. Visitors who have reduced motion turned on see the final frames right away.

**Characters.** All people are original, stylised vector illustrations with featureless faces. They are not portraits of the couple or of any real person.

## What was checked for this version

- `npm install` / `npm ci` and `npm run build` succeed. The production build has no TypeScript errors.
- Headless Chromium was run at 320×568, 360×740, 375×667, 390×844, 430×932, 768×1024, 1024×768 and 1440×900:
  - The opening shows on load and again after a reload; there is no “छोड़ें”; the hero is not clipped; the scroll cue is visible.
  - The bride section shows exactly “दुल्हन” / “मेहवश” and the new text, with no city line.
  - The Haldi section shows “हल्दी” and “24 दिसंबर 2026 | गुरुवार”, and no time.
  - Mehendi shows 25 दिसंबर 2026 · शुक्रवार | शाम 6:00 बजे, and all 5 timeline entries render correctly.
  - The page has exactly one Maps link, with the exact coordinates.
  - There is no calendar, no Baraat, no dead anchor links and no “undefined”/“null” text.
  - The credit is readable and plain text.
  - The share button calls the native share sheet with the live URL. In the test the share sheet was simulated.
  - The music button turns playback off and on.
  - The mobile menu reaches the Haldi section and highlights it.
  - There is no horizontal overflow and there are no console errors or warnings.
- Screenshots of every section were reviewed at these widths.
- **Not checked:** the sound itself was not listened to, and nothing was tested on a real iPhone or Android phone. Please preview the site on your own phone before sharing it.

## Music

`public/audio/wedding-theme.mp3` is an **original instrumental composed for this site**. It has a tanpura drone, a shehnai-style reed melody in a Pilu/Khamaj mood, santoor sparkle and a soft keherwa dholak. It was synthesised from scratch with `scripts/compose-music.py`, using no samples and no third-party recordings, so there is nothing to license. It loops seamlessly.

How the music works:

- It starts only after the guest taps “आगे देखें”, which follows browser autoplay rules.
- It fades in gently at a low volume, using Web Audio so the fade also works on iPhone.
- It pauses when the tab is hidden and resumes when the guest comes back.
- The floating button at the bottom right turns it on and off.

To regenerate or change the track (needs Python 3 + numpy, and ffmpeg):

```bash
python3 scripts/compose-music.py theme.wav
ffmpeg -i theme.wav -b:a 128k public/audio/wedding-theme.mp3
```

To use your own track, replace `public/audio/wedding-theme.mp3` and keep the same file name.

## Editing the details

All names, dates, times, venue and phone numbers live in one file:

```
src/lib/wedding.ts
```

Change them there and the whole site updates, including the timeline, the Haldi/Mehendi sections, the venue and the countdown. An event without a confirmed time (currently हल्दी) simply leaves `time` out, and nothing is shown in its place.

## Run locally

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

**Option A: dashboard (easiest)**

1. Unzip `Mehwash-Monu-Wedding-Final.zip` and push the folder to a new GitHub repository.
2. Go to https://vercel.com/new, import the repository and click **Deploy**. No settings or environment variables are needed, because Vercel detects Next.js automatically.
3. Share the `https://<your-project>.vercel.app` link on WhatsApp.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

**Optional: custom domain.** Add the domain in Vercel → Project → Settings → Domains. WhatsApp link previews use your production domain automatically. To force a specific domain, set the environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com`.

### Notes

- **Sharing.** “शेयर करें” uses the phone's native share sheet when it's available, and falls back to WhatsApp. It always shares the URL the site is currently running on, so there's no hard-coded domain.
- **Maps.** The site has exactly one Maps link: the “लोकेशन देखें” button in the venue section. It opens Google Maps with the exact venue coordinates (28.0356133, 73.3065343, BARATGHAR (NW Railway), Lalgarh, Bikaner 334004). The link is `mapsUrl` in `src/lib/wedding.ts`.
- **WhatsApp preview.** The preview image is `public/og.jpg` (1200×630).
- **Search engines.** Indexing is turned off (`robots: noindex`) because this is a private family invitation. Change `robots` in `src/app/layout.tsx` if you want it indexed.
- **Accessibility.** Guests who have reduced motion turned on skip every animation: each scene shows its final composition immediately and ambient loops are switched off.

## Project structure

```
src/
  app/
    layout.tsx             fonts, SEO/OG metadata
    page.tsx
    globals.css            Tailwind v4 theme, palette, ambient + character keyframes
    icon.svg
  components/
    WeddingExperience.tsx  page order
    Opening.tsx  Hero.tsx  BrideCelebration.tsx  Haldi.tsx  Mehendi.tsx  Events.tsx
    Nikah.tsx  Venue.tsx  Family.tsx  Finale.tsx  Countdown.tsx
    Nav.tsx  Music.tsx  Actions.tsx  ReplayButton.tsx
    haldi/HaldiWorld.tsx   sunlit courtyard, marigold wall, drapes, brass bowls
    haldi/HaldiBride.tsx   seated bride in haldi yellow with flower jewellery
    nikah/NikahWorld.tsx   hall, stage, families, guests
    figures/Figure.tsx     articulated characters used in the Nikah scene
    Bride.tsx              bride illustration
    ornaments.tsx          lanterns, garlands, jali, flowers, petals
  lib/
    wedding.ts             ← all wedding data (events, venue coordinates, contacts)
    useScene.ts            play-once timelines, off-screen pausing, replay, reduced motion
    camera.ts              SVG "camera" (viewBox framing for any screen shape)
    svg.ts                 geometry helpers (Mughal arches, petals…)
public/
  audio/wedding-theme.mp3  original music
  og.jpg                   WhatsApp/social preview
scripts/
  compose-music.py         theme generator
```

## Mobile fix (Mehwash-Monu-Wedding-Mobile-Fixed)

- `color-scheme: only light` (CSS + viewport meta) stops Android Chrome/Samsung auto-dark from dimming the ivory design.
- Content-first motion: headings/names never animate from opacity 0 or blur; only a small lift.
- Opening entrance shortened to ~1.3s after "आगे देखें"; still replays on every reload.
- Heavy section art mounts only when near the viewport (smaller HTML, no tap stall).
- Contacts redesigned: ivory cards, burgundy "कॉल करें" (tel:) and green WhatsApp (wa.me) buttons, 48px targets.
- Footer: "Developed by Konnsept LLP" (plain text) with an adjacent WhatsApp icon button and no phone number.
- Mobile nav has a solid ivory background with a soft border.

Tested in headless Chromium at 320–1440 widths; not tested on a real phone. Forced dark mode was emulated in Chromium only.

Deploy: push to GitHub → import in Vercel (framework: Next.js) → Deploy. No env vars needed.
