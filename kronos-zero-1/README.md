# KRONOS // ZERO-1 — Flagship Scroll Cinema Showcase

Luxury Swiss Grade-5 Titanium Skeleton Tourbillon concept showcase built on the **ELON CineScroll Engine** (`< 2.5MB WebP · 60fps Canvas · 0.8s LCP`).

## Inject Real Google Flow Videos (1 Command)

This site includes a procedural tourbillon canvas preview while `frames/manifest.js` has `ready: false`. As soon as your rendered `.mp4` clips are ready, run:

```bash
node ../cinescroll-engine/scripts/extract_frames.mjs \
  --inputs path/to/clip1.mp4,path/to/clip2.mp4 \
  --out ./frames \
  --desktop-frames 144 \
  --mobile-frames 72
```

No HTML, CSS, or JS edits are needed — `frames/manifest.js` automatically flips `ready: true`, switching the canvas seamlessly to 2-phase progressive WebP frames (`frames/poster.webp`, `frames/desktop/f-0001.webp...`, `frames/mobile/f-0001.webp...`).

## Highlights
- **Zero-Collision 3-Act Cinema (`620vh` desktop / `420vh` mobile):**
  - Act I (`0%–18%`): `TIME, DECONSTRUCTED.` + isolated bottom-right scroll cue.
  - Act II (`20%–58%`): 3 sequential dark glassmorphic cards on alternating side margins (`01 / DOMED SAPPHIRE`, `02 / GRADE-5 TITANIUM`, `03 / 312 MICRO-COMPONENTS`).
  - Act III (`62%–92%`): `PRECISION YOU CAN FEEL.` tourbillon dive climax.
  - Live Telemetry HUD (`DEPTH 0.0mm -> 14.8mm | 28,800 VPH | CALIBER K-01` + gold progress bar).
- **Cursor-Spotlight 6-Card Bento Grid (`#specs`)** & **4-Pillar Architecture (`#architecture`)**.
- **Interactive Modal (`Reserve Edition #001/050`)** + **Boutique Studio Conversion Banner (`#studio`)**.
- **SEO & Accessibility:** OpenGraph, Twitter Card, JSON-LD `Product`, minimalist SVG favicon, `prefers-reduced-motion` support, responsive across `1440px`, `1280px`, and `390px`.

## Local Preview
Open `index.html` directly or serve via any static server:

```bash
npx --yes serve .
```
