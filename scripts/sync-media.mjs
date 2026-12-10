import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const assetsDir = path.join(publicDir, "assets");
const designsDir = path.join(publicDir, "designs");
const cvDir = path.join(publicDir, "cv");
const outPath = path.join(root, "src", "data", "media-manifest.json");

const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

function fileExists(relPath) {
  return fs.existsSync(path.join(publicDir, relPath));
}

function humanizeSlug(filename) {
  const base = filename.replace(/\.[^.]+$/, "");
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function inferCategory(relFolder, filename) {
  const folder = relFolder.toLowerCase();
  const lower = filename.toLowerCase();
  if (folder.includes("thumbnail") || lower.includes("thumb")) return "thumbnails";
  if (folder.includes("social") || lower.includes("reel") || lower.includes("post") || lower.includes("story")) {
    return "social";
  }
  if (folder.includes("ad") || lower.includes("ad") || lower.includes("commercial") || lower.includes("perfume") || lower.includes("product")) {
    return "ad-visuals";
  }
  return "ad-visuals";
}

function scanDesigns(dir, relPrefix = "") {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = path.join(dir, entry.name);
    const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      results.push(...scanDesigns(fullPath, relPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTS.has(ext)) {
        results.push({
          id: relPath.replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase(),
          filename: entry.name,
          src: `/designs/${relPath.replace(/\\/g, "/")}`,
          category: inferCategory(relPrefix, entry.name),
          title: humanizeSlug(entry.name),
        });
      }
    }
  }

  return results;
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(designsDir, { recursive: true });
fs.mkdirSync(cvDir, { recursive: true });

const manifest = {
  generatedAt: new Date().toISOString(),
  assets: {
    heroPortrait: fileExists("assets/hero-portrait.png") ? "/assets/hero-portrait.png" : null,
    aiHandLeft: fileExists("assets/ai-hand-left.png") ? "/assets/ai-hand-left.png" : null,
    humanHandRight: fileExists("assets/human-hand-right.png") ? "/assets/human-hand-right.png" : null,
  },
  cv: {
    en: fileExists("cv/Abdulwahab_Mahmoud_ATS_CV_EN_Final.pdf")
      ? "/cv/Abdulwahab_Mahmoud_ATS_CV_EN_Final.pdf"
      : null,
    ar: fileExists("cv/Abdulwahab_Mahmoud_ATS_CV_AR_Final.pdf")
      ? "/cv/Abdulwahab_Mahmoud_ATS_CV_AR_Final.pdf"
      : null,
  },
  designs: scanDesigns(designsDir),
};

fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(
  `[sync-media] assets=(portrait:${Boolean(manifest.assets.heroPortrait)}, aiHand:${Boolean(manifest.assets.aiHandLeft)}, humanHand:${Boolean(manifest.assets.humanHandRight)}), designs=${manifest.designs.length}, cv=(en:${Boolean(manifest.cv.en)}, ar:${Boolean(manifest.cv.ar)})`
);
