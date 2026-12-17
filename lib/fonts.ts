import { Geist_Mono, Outfit } from "next/font/google";
import localFont from "next/font/local";

export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-outfit",
  display: "swap",
});

// Eyebrows, labels, tags and specs (BRIEF-v3 §1).
export const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

// Self-hosted so we can set size-adjust and the brief's unicode-range (next/font/google can't).
// Two identical instances (font options must be literals): /bn preloads it to avoid layout shift,
// English pages fetch it lazily, only for the ৳ sign.
export const hind = localFont({
  src: [
    { path: "../assets/fonts/hind-siliguri-bengali-400.woff2", weight: "400" },
    { path: "../assets/fonts/hind-siliguri-bengali-500.woff2", weight: "500" },
    { path: "../assets/fonts/hind-siliguri-bengali-600.woff2", weight: "600" },
  ],
  variable: "--font-hind",
  display: "swap",
  adjustFontFallback: false,
  preload: false,
  declarations: [
    { prop: "size-adjust", value: "108.5%" },
    { prop: "unicode-range", value: "U+0980-09FF, U+0964-0965, U+200C-200D, U+25CC" },
  ],
});
