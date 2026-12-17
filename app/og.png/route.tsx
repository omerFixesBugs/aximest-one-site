import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import en from "@/content/en";

// 1200×630 Open Graph image, built at build time from the brand: logo, headline, accent.
export const dynamic = "force-static";

export async function GET() {
  const dir = process.cwd();
  const [light, medium, logo] = await Promise.all([
    readFile(join(dir, "assets/og/outfit-300.ttf")),
    readFile(join(dir, "assets/og/outfit-500.ttf")),
    readFile(join(dir, "brand/aximest-lockup-black.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(140deg, #EAF3F1 0%, #E7ECF7 42%, #ECE8F7 100%)",
          fontFamily: "Outfit",
          color: "#111218",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={233} height={64} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 500, color: "#3F3FD9" }}>Aximest One</div>
          <div style={{ fontSize: 88, fontWeight: 300, letterSpacing: "-0.045em", lineHeight: 1.02, marginTop: 12, maxWidth: 760 }}>
            {en.hero.title}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -120,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "#5B5CF6",
            display: "flex",
          }}
        />
        <div style={{ position: "absolute", right: -40, bottom: -40, width: 360, height: 360, borderRadius: 999, border: "2px solid rgba(255,255,255,.25)", display: "flex" }} />
        <div style={{ position: "absolute", right: 40, bottom: 40, width: 200, height: 200, borderRadius: 999, border: "2px solid rgba(255,255,255,.2)", display: "flex" }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Outfit", data: light, weight: 300 },
        { name: "Outfit", data: medium, weight: 500 },
      ],
    },
  );
}
