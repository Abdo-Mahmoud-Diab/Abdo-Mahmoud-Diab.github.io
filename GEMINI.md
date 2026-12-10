# Project Rules & Engineering Standards — Abdulwahab Mahmoud Portfolio

## 1. Core Tech Stack (Mandatory)
- Framework: Next.js (App Router) + TypeScript + Tailwind CSS (or Vite + React + TypeScript if static export to GitHub Pages/Netlify is requested).
- Animation Engine: GSAP (`gsap` + `ScrollTrigger` + `@gsap/react` using `useGSAP` for automatic cleanup) + Lenis (`lenis`) for inertial smooth scrolling.
- Icons: `lucide-react`.

## 2. 60fps Motion & Performance Law (NON-NEGOTIABLE)
- Single RAF Loop: Disable Lenis `autoRaf: false` and drive Lenis from GSAP's `gsap.ticker` so Lenis and ScrollTrigger share ONE exact animation loop with zero frame jitter.
- Call `ScrollTrigger.refresh()` after fonts load and after language (RTL/LTR) or theme toggles.
- GPU-Composited Properties ONLY: Animate ONLY `transform` (`x`, `y`, `scale`, `rotate`, `rotateX`, `rotateY`) and `opacity` / `clip-path`. NEVER animate `top`, `left`, `width`, `height`, or `margin` on scroll.
- Accessibility: Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` by disabling heavy parallax/scrub animations when reduced motion is enabled.
- Mobile Optimization: Keep scrub/parallax lighter on mobile screens (`< 768px`) and ensure zero horizontal overflow (`overflow-x: clip`, never `overflow: hidden` on `body` which breaks sticky/pinned elements).

## 3. Hard Negative Constraints (STRICTLY FORBIDDEN)
- NEVER mention Motion Graphics, Adobe After Effects, Blender, PC repair/maintenance, or accounting work history anywhere on the website.
- NEVER invent fake client testimonials, fake brands, or fake metrics. Use ONLY the verified candidate facts and numbers provided in the brief.
- NEVER leave broken images or empty black boxes. Use cleanly architected asset paths in `/public/assets/` with graceful high-craft fallbacks.

## 4. Bilingual (AR / EN) & Theme Integrity
- Full instant toggle between English (`dir="ltr"`) and Arabic (`dir="rtl"`), switching fonts automatically (`Syne` + `Inter` for EN; `Cairo` + `Tajawal` for AR).
- Isolate embedded LTR tokens (phone `+20 155 779 6150`, email, `@sky3dx`, `9:16`) in Arabic mode with `dir="ltr"` and `unicode-bidi: isolate`.
- Support 3 selectable themes via a sleek theme switcher:
  1. `editorial-cinema` (Default: Editorial Cream Hero + Pitch-Black Cinema Middle + Crisp White Showcase + Hands Synergy)
  2. `dark-studio` (Full Obsidian Dark Studio with Crimson `#DC2626` & Electric Teal `#0D9488` accents)
  3. `liquid-glass` (Midnight Deep Navy with Frosted Glassmorphism cards and subtle ambient glow)