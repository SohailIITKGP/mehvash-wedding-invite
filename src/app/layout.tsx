import type { Metadata, Viewport } from "next";
import { Tiro_Devanagari_Hindi, Noto_Serif_Devanagari, Mukta, Cormorant_Garamond } from "next/font/google";
import { wedding } from "@/lib/wedding";
import "./globals.css";

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  style: ["normal"],
  variable: "--font-tiro",
  display: "swap",
});
const notoSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-serif",
  display: "swap",
  preload: false,
});
const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mukta",
  display: "swap",
  preload: false,
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  // On Vercel this resolves to the real deployment URL automatically.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000"),
  ),
  title: wedding.site.title,
  description: wedding.site.description,
  applicationName: "मेहवश हमराह मोनू",
  openGraph: {
    type: "website",
    locale: "hi_IN",
    title: "मेहवश हमराह मोनू",
    description: "रविवार, 27 दिसंबर 2026 · बीकानेर — बेलिम ख़ानदान आपका तहे दिल से स्वागत करता है।",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "मेहवश हमराह मोनू" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "मेहवश हमराह मोनू",
    description: "रविवार, 27 दिसंबर 2026 · बीकानेर",
    images: ["/og.jpg"],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#2B1530",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // This is a hand-coloured light design. "only light" stops Android Chrome's
  // auto-dark / Samsung Internet dark mode from recolouring it (which turned the
  // hero names near-white on ivory and the contact cards dark brown).
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="hi"
      suppressHydrationWarning
      className={`${tiro.variable} ${notoSerif.variable} ${mukta.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
