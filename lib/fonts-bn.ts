import localFont from "next/font/local";

// Same as `hind` in fonts.ts, but preloaded. Used only in app/(bn)/bn/layout.tsx (a nested layout:
// fonts in a root layout preload on every route). 600 left out: the site never uses it.
export const hindBn = localFont({
  src: [
    { path: "../assets/fonts/hind-siliguri-bengali-400.woff2", weight: "400" },
    { path: "../assets/fonts/hind-siliguri-bengali-500.woff2", weight: "500" },
  ],
  variable: "--font-hind",
  display: "swap",
  adjustFontFallback: false,
  preload: true,
  declarations: [
    { prop: "size-adjust", value: "108.5%" },
    { prop: "unicode-range", value: "U+0980-09FF, U+0964-0965, U+200C-200D, U+25CC" },
  ],
});
