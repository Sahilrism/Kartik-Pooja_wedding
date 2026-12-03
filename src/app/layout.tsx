import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const marathi = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--font-marathi", display: "swap" });
const cursive = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-cursive", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || "https://kartik-pooja-wedding.onrender.com"),
  title: "Pooja & Kartik | A Beautiful Beginning",
  description: "Join Pooja and Kartik as they celebrate their wedding.",
  openGraph: {
    title: "Pooja & Kartik | A Beautiful Beginning",
    description: "A little invitation to celebrate a beautiful new beginning. Tap to open.",
    images: [{ url: "/images/wedding-share.jpg", width: 1200, height: 675, alt: "Pooja and Kartik invite you to their wedding" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#352344",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${cormorant.variable} ${manrope.variable} ${marathi.variable} ${cursive.variable}`}>{children}</body></html>;
}
