import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import en from "@/content/en";

// 1200×630 Open Graph image, built at build time from the brand: logo, headline, accent.
export const dynamic = "force-static";

export async function GET() {
  const dir = process.cwd();
  const [medium, logo] = await Promise.all([
    readFile(join(dir, "assets/og/outfit-500.ttf")),
    readFile(join(dir, "brand/aximest-lockup-white.png")),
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
          background: "#05060A",
          fontFamily: "Outfit",
          color: "#F4F4F2",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={291} height={80} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, fontWeight: 500, color: "#7C8093", letterSpacing: 4 }}>AXIMEST ONE · BUSINESS OPERATING SYSTEM</div>
          <div style={{ display: "flex", flexWrap: "wrap", maxWidth: 1000, columnGap: 22, fontSize: 84, fontWeight: 500, letterSpacing: -3.5, lineHeight: 1.02, marginTop: 16 }}>
            {en.hero.title.split(" ").map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", right: -260, top: -200, width: 760, height: 760, borderRadius: 999, background: "radial-gradient(closest-side, rgba(91,92,246,.45), rgba(5,6,10,0))", display: "flex" }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Outfit", data: medium, weight: 500 },
      ],
    },
  );
}
