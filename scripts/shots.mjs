// Exports the real app screenshots (assets/app-shots/*.png) to public/shots/*.webp and lib/shots.json.
// Run: node scripts/shots.mjs
// Each shot gets <name>.webp (1x), <name>@2x.webp and, when wider than 800px, <name>-800.webp. Drop a sharper export in as
// assets/app-shots/<file>@2x.png (twice the pixels) and re-run: the @2x files use it, no code changes.
// Until then @2x is a copy of 1x (never upscaled).
import sharp from "sharp";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const src = "assets/app-shots/";
const out = "public/shots/";
mkdirSync(out, { recursive: true });

// name: [source file, crop {left, top, width, height} in 1x pixels, or null for the whole shot]
const shots = {
  "overview-dark": ["overview-dark", { left: 0, top: 0, width: 1366, height: 1084 }],
  "overview-light": ["overview-light", { left: 0, top: 0, width: 1366, height: 1084 }],
  register: ["register-dark", null],
  inventory: ["inventory-light", null],
  reports: ["reports-light", null],
  labels: ["labels-dark", { left: 0, top: 0, width: 1920, height: 1080 }],
  phone: ["overview-phone-dark", { left: 0, top: 0, width: 375, height: 812 }],
  // Zoomed crops for the detail bento and the hero fragments
  "crop-sales-today": ["overview-dark", { left: 20, top: 188, width: 332, height: 277 }],
  "crop-payments": ["register-dark", { left: 922, top: 410, width: 420, height: 254 }],
  "crop-stock-row": ["inventory-light", { left: 28, top: 436, width: 985, height: 224 }],
  "crop-variants": ["labels-dark", { left: 40, top: 352, width: 760, height: 330 }],
  "crop-label-settings": ["labels-dark", { left: 1532, top: 270, width: 360, height: 400 }],
  "crop-people": ["overview-dark", { left: 20, top: 1092, width: 1326, height: 268 }],
  "crop-money-in": ["overview-dark", { left: 904, top: 466, width: 442, height: 360 }],
  "crop-running-low": ["overview-dark", { left: 904, top: 826, width: 442, height: 266 }],
  "crop-profit": ["overview-dark", { left: 352, top: 188, width: 340, height: 277 }],
  "crop-inventory-stats": ["inventory-light", { left: 20, top: 192, width: 1326, height: 150 }],
  "crop-reports-summary": ["reports-light", { left: 20, top: 292, width: 1326, height: 204 }],
  "crop-reports-tabs": ["reports-light", { left: 20, top: 118, width: 620, height: 168 }],
  "crop-register-grid": ["register-dark", { left: 14, top: 164, width: 900, height: 340 }],
  "crop-cart": ["register-dark", { left: 922, top: 20, width: 420, height: 380 }],
  "crop-owed": ["overview-dark", { left: 1015, top: 188, width: 331, height: 277 }],
};

const manifest = {};
for (const [name, [file, crop]] of Object.entries(shots)) {
  const one = sharp(src + file + ".png");
  const img = crop ? one.extract(crop) : one;
  const { width, height } = await img.clone().webp({ quality: 82 }).toFile(out + name + ".webp");
  const hi = src + file + "@2x.png";
  if (existsSync(hi)) {
    const s = sharp(hi);
    const c2 = crop && { left: crop.left * 2, top: crop.top * 2, width: crop.width * 2, height: crop.height * 2 };
    await (c2 ? s.extract(c2) : s).webp({ quality: 80 }).toFile(out + name + "@2x.webp");
  } else {
    await img.clone().webp({ quality: 82 }).toFile(out + name + "@2x.webp");
  }
  // Phones: an 800px version of anything wider (smaller download, same sharpness at phone sizes).
  if (width > 800) await img.clone().resize(800).webp({ quality: 80 }).toFile(out + name + "-800.webp");
  manifest[name] = { w: width, h: height };
}
writeFileSync("lib/shots.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(manifest);
