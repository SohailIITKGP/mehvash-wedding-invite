/**
 * ─────────────────────────────────────────────────────────────
 *  सारी शादी की जानकारी यहीं से बदलें  ·  All wedding data lives here.
 *  Edit names, dates, times, venue and phone numbers in this one file.
 * ─────────────────────────────────────────────────────────────
 */

export type WeddingEvent = {
  id: "baat" | "haldi" | "mehendi" | "daawat" | "nikah";
  name: string;
  date: string; // "24 दिसंबर 2026"
  day: string; // "गुरुवार"
  /** Display time, e.g. "दोपहर 3:00 बजे". Omitted when no time has been confirmed (Haldi). */
  time?: string;
  /** ISO start time with IST offset. Omitted together with `time`. */
  startsAt?: string;
  venue?: { name: string; area: string };
  note: string;
};

/**
 * Ceremonies in date order. रस्म-ए-बात and हल्दी are both on 24 December;
 * हल्दी has no confirmed time, so neither order nor time is implied for it.
 */
const EVENTS: WeddingEvent[] = [
  {
    id: "baat",
    name: "रस्म-ए-बात",
    date: "24 दिसंबर 2026",
    day: "गुरुवार",
    time: "दोपहर 3:00 बजे",
    startsAt: "2026-12-24T15:00:00+05:30",
    note: "रिश्ते की पहली मीठी रस्म",
  },
  {
    id: "haldi",
    name: "हल्दी",
    date: "24 दिसंबर 2026",
    day: "गुरुवार",
    // time not confirmed yet — intentionally left out (nothing is shown)
    note: "हल्दी की रौनक, अपनों के संग",
  },
  {
    id: "mehendi",
    /** formal name: रस्म-ए-मेहंदी — displayed simply as "मेहंदी" */
    name: "मेहंदी",
    date: "25 दिसंबर 2026",
    day: "शुक्रवार",
    time: "शाम 6:00 बजे",
    startsAt: "2026-12-25T18:00:00+05:30",
    note: "रंग, गीत और मेहंदी की ख़ुशबू",
  },
  {
    id: "daawat",
    name: "दावत-ए-आम",
    date: "27 दिसंबर 2026",
    day: "रविवार",
    time: "शाम 6:00 बजे",
    startsAt: "2026-12-27T18:00:00+05:30",
    venue: { name: "रेलवे बारात घर", area: "लालगढ़, बीकानेर" },
    note: "सब अपनों के साथ शादी की दावत",
  },
  {
    id: "nikah",
    name: "सुन्नत-ए-निकाह",
    date: "27 दिसंबर 2026",
    day: "रविवार",
    time: "रात 8:00 बजे",
    startsAt: "2026-12-27T20:00:00+05:30",
    note: "एक खूबसूरत नई शुरुआत",
  },
];

export const wedding = {
  bride: {
    firstName: "मेहवश",
    fullName: "मेहवश बेलिम",
    father: "अख्तर अली",
    mother: "रफीकन बानो",
    city: "बीकानेर, राजस्थान",
  },
  groom: {
    firstName: "मोनू",
    fullName: "मोनू तंवर",
    father: "युसुफ अली",
    mother: "मरियम बानो",
    city: "श्री गंगानगर, राजस्थान",
  },

  brideFamily: "अख्तर अली एवं रफीकन बानो",
  groomFamily: "युसुफ अली एवं मरियम बानो",
  grandparents: "मरहूम हाजी असगर अली एवं हाज्जन कनीजा बानो",

  /** Public-facing couple branding (use everywhere instead of "A और B"). */
  couple: "मेहवश हमराह मोनू",
  coupleParts: ["मेहवश", "हमराह", "मोनू"] as const,

  weddingDay: "रविवार, 27 दिसंबर 2026",
  weddingDateShort: "27 दिसंबर 2026",

  /** Countdown target: Nikah, 27 Dec 2026, 8:00 PM IST */
  nikahStartsAt: "2026-12-27T20:00:00+05:30",

  venue: {
    name: "रेलवे बारात घर",
    area: "लालगढ़, बीकानेर, राजस्थान",
    forEvent: "दावत-ए-आम",
    /** BARATGHAR (NW Railway), Lalgarh, Bikaner, Rajasthan 334004 — from the family's own Google Maps link. */
    lat: 28.0356133,
    lng: 73.3065343,
  },

  contacts: ["8233146305", "9214911858", "8078678324"],

  /** Website developer — shown only in the footer, separate from the family contacts. */
  developer: { name: "Konnsept LLP", phone: "8278637608", whatsapp: "https://wa.me/918278637608" },

  events: EVENTS,

  site: {
    title: "मेहवश हमराह मोनू · 27 दिसंबर 2026",
    description:
      "मेहवश हमराह मोनू — मेहवश बेलिम व मोनू तंवर की शादी, रविवार, 27 दिसंबर 2026, बीकानेर। हमारी खुशियों में आपका दिल से स्वागत है।",
    shareText: "मेहवश हमराह मोनू — रविवार, 27 दिसंबर 2026, बीकानेर। आपका दिल से स्वागत है। शादी की दावत देखें:",
  },
} as const;

/** The one and only Maps link on the site: exact venue coordinates (Venue section). */
export const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=28.0356133%2C73.3065343";

export const formatPhone = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`;
