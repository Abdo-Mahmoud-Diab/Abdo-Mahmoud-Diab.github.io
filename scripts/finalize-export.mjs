import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
if (fs.existsSync(outDir)) {
  const nojekyllPath = path.join(outDir, ".nojekyll");
  fs.writeFileSync(nojekyllPath, "", "utf8");
  console.log("[postbuild] Created out/.nojekyll for GitHub Pages compatibility.");
}
