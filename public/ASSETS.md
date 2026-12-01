# Asset drop-in guide

Drop a real image at the path below and it replaces the generated placeholder.
Paths come from the `image` field in `src/data/projects.ts`. **PNG or JPG both
work** — if you use a different extension than listed, just tell me and I'll
point the data at it (or match the filename exactly).

## Profile
- [x] `public/profile.JPG` — portrait, 4:5

## Project screenshots — 16:10, ~1200×750

### Web3
- [x] `public/projects/synaulearn.png`
- [x] `public/projects/draint.png`
- [x] `public/projects/auroom.png`
- [x] `public/projects/castel.png`
- [x] `public/projects/airena.png`
- [x] `public/projects/mbg.png`
- [ ] `public/projects/mantle-research.jpg` — research repo, no live site (GitHub screenshot?)

### Product
- [ ] `public/projects/village-erp.jpg` — private (client)
- [ ] `public/projects/strukku.jpg` — live: strukku.vercel.app

### Mobile
- [x] `public/projects/tactura.png` — App Store screenshot
- [ ] `public/projects/inker.jpg`
- [ ] `public/projects/nomi.jpg`
- [ ] `public/projects/remixstocks.jpg` — private

### Tinkering
- [ ] `public/projects/ship-trim-monitoring.jpg` — private (client)
- [ ] `public/projects/hyperliquid-assistant.jpg` — private
- [ ] `public/projects/hellministrative.jpg` — live: obil.itch.io/hellministrative

## Hero (optional)
- [ ] `public/hero.webm` or `public/hero.mp4` — muted ambient loop
- [ ] `public/hero-poster.jpg` — video poster

## Generated automatically (edit in code, no file needed)
- Favicon — `src/app/icon.svg` (+ `apple-icon.svg`)
- Social share image — `src/app/opengraph-image.tsx` (1200×630 PNG)

## Before deploy
- Set `metadataBase` in `src/app/layout.tsx` to the real domain.
