# Portfolio Asset & Deployment Guide — Abdulwahab Mahmoud

## 1. Core Transparent PNG Assets (`/public/assets/`)
Replace any of these 3 files with your own transparent PNG cutouts using the exact filenames below. The site automatically renders your replacements on next dev/build:

1. `public/assets/hero-portrait.png` — Transparent PNG portrait of Abdulwahab for Section 1 (Hero). Recommended square or vertical studio cutout (`1024×1024` or taller).
2. `public/assets/ai-hand-left.png` — Transparent PNG of the robotic AI hand entering from the left in Section 4 (Human + AI Synergy).
3. `public/assets/human-hand-right.png` — Transparent PNG of the human hand entering from the right in Section 4 (Human + AI Synergy).

---

## 2. Photoshop Graphic Design Gallery (`/public/designs/`)
Drop any `.png`, `.jpg`, `.jpeg`, or `.webp` exports into `/public/designs/` (or organize into subfolders):
- `public/designs/thumbnails/` — Automatically tagged as **Thumbnails**
- `public/designs/social/` — Automatically tagged as **Social Media Designs**
- `public/designs/ads/` — Automatically tagged as **Ad Visuals**

The manifest script `scripts/sync-media.mjs` runs automatically before `npm run dev` and `npm run build` (`predev` / `prebuild`), discovering new image files and displaying them automatically in the Photoshop Gallery. You can also customize titles and descriptions inside `src/data/designs.ts`.

---

## 3. Video Portfolio Links (`src/data/projects.ts`)
Open `src/data/projects.ts` and paste any of the following on each project entry:
- `youtubeId`: Only the video ID from `youtube.com/watch?v=VIDEO_ID`
- `driveFileId`: Your Google Drive file ID (ensure sharing is set to "Anyone with the link")
- `mp4Url`: Local MP4 path such as `/videos/my-commercial.mp4`
- `thumbnailUrl`: Optional custom poster path inside `/public/assets/` or `/public/designs/`

---

## 4. CV PDF Files (`/public/cv/`)
Drop your two PDF files using these exact filenames so the Download CV buttons in the footer download them directly:
- `public/cv/Abdulwahab_Mahmoud_ATS_CV_EN_Final.pdf`
- `public/cv/Abdulwahab_Mahmoud_ATS_CV_AR_Final.pdf`

---

## 5. Run & Deploy (Netlify / GitHub Pages)

### Local Development
```bash
npm run dev
```

### Static Production Build (`out/` folder)
```bash
npm run build
```

### Deploy to Netlify
- Build command: `npm run build`
- Publish directory: `out`

### Deploy to GitHub Pages
- If hosting at `https://<username>.github.io/<repo-name>/`, build with:
  ```bash
  NEXT_PUBLIC_BASE_PATH="/<repo-name>" npm run build
  ```
- Publish the generated `out/` folder to GitHub Pages (`gh-pages` branch or GitHub Actions `actions/upload-pages-artifact`).
