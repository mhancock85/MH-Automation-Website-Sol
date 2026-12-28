// Copies the brand styles, fonts and icons from the design system into this site.
// The site keeps its own copies so Vercel can build it. Run `npm run sync:brand` after the design system changes.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const brand = join(site, "../../brand");
const files = {
  "mh-automation-design-system/tokens.css": "src/brand/tokens.css",
  "mh-automation-design-system/components/bundle.css": "src/brand/components.css",
  "mh-automation-design-system/assets/Artwork/listing-hero.svg": "src/brand/listing-hero.svg",
  "mh-automation-design-system/fonts/Syne-Variable.woff2": "src/brand/fonts/Syne-Variable.woff2",
  "mh-automation-design-system/fonts/Archivo-Variable.woff2": "src/brand/fonts/Archivo-Variable.woff2",
  "mh-automation-design-system/FONT-LICENCES.txt": "src/brand/fonts/FONT-LICENCES.txt",
  "MH-Automation-Brand-Pack/assets/icons/favicon.svg": "public/favicon.svg",
  "MH-Automation-Brand-Pack/assets/icons/favicon.ico": "public/favicon.ico",
  "MH-Automation-Brand-Pack/assets/icons/apple-touch-icon.png": "public/apple-touch-icon.png",
};

const missing = Object.keys(files).filter((from) => !existsSync(join(brand, from)));
if (missing.length) {
  console.error(`❌ Brand sync stopped, nothing copied. Missing:\n${missing.join("\n")}`);
  process.exit(1);
}
for (const [from, to] of Object.entries(files)) {
  mkdirSync(dirname(join(site, to)), { recursive: true });
  copyFileSync(join(brand, from), join(site, to));
}
console.log(`✅ ${Object.keys(files).length} brand files copied`);
