# TODO

## Before deploy
- [ ] Set `metadataBase` in `src/app/layout.tsx` to the real domain (currently placeholder `https://vito-rizki.vercel.app`) so the OG/social share image resolves to an absolute URL.
- [ ] Deploy to Vercel (project is `output: 'export'`, so any static host works too).

## Hackathon labels — needs your input
Most Web3 projects were hackathon submissions. The `event` / `award` fields in
`src/data/projects.ts` render a label on the card (and a gold "Winner" badge).
Filled in so far:
- [x] **SynauLearn** — Base Batches 002 · Builder Track, **Top 50 Finalist** of 900+ →
      Incubase mentorship. (Corrected from "Winner": the official @base announcement
      says "50 Builder track finalists", not a single winner.)
- [x] **Mantle Gas Fee Research** — Mantle Research Challenge 2026 · Track 1, **1st Place**
      ($1,000, of 430+ submissions). Confirmed from the @Mantle_Official results post.

- [x] **Airena** — 0G APAC Hackathon ([submission](https://www.hackquest.io/projects/AIRENA))
- [x] **drain't** — MetaMask × 1Shot × Venice AI Dev Cook-Off ([submission](https://www.hackquest.io/projects/Draint))
- [x] **AuRoom** 1/3 — Mantle Global Hackathon 2025 ([submission](https://www.hackquest.io/projects/Mantle-Global-Hackathon-2025-AuRoom-Emergency-Rupiah-Access-for-Gold-Holders))
- [x] **AuRoom** 2/3 — Lisk Builders Challenge 3 ([submission](https://devfolio.co/projects/auroom-6214))
- [x] **Mantle Bot Gate** — Mantle Turing Test Hackathon 2026 ([submission](https://dorahacks.io/buidl/45089))
- [x] **Castel** — APAC Stellar Hackathon (Rise In) — ⏳ results not announced yet
- [x] **AuRoom** 3/3 — Base Indonesia Hackathon 2025 ([submission](https://devfolio.co/projects/auroom-cdb0))
- [x] **Mantle Gas Fee Research** — Mantle Research Challenge 2026 · Track 1 (announced via Mantle's X, no platform page)
- [x] **HellMinistrative** — Gameseed 2026 PC game jam ([play](https://obil.itch.io/hellministrative) · [jam](https://itch.io/jam/gameseed-2026-pc))

Still open:
- [ ] **Castel** — add `award` to its submission once APAC Stellar results are announced
- [ ] Any other placements/prizes? (drain't, AuRoom, Airena, Castel, MBG results — if any placed)
- [ ] **Mantle Gas Fee Research** — link the X post announcing the challenge, if you want it clickable

## New category: Mobile — pending additions
Added `Mobile` to `Category` + `FILTERS`. Inker moved there (Apple Developer Academy,
released on TestFlight). Waiting on a 1-line description for each of these before adding:

- [x] **Inker** — moved to Mobile (Academy, TestFlight)
- [x] **Nomi** — added (Academy, TestFlight, `role: "Team"`) — description written from source
- [x] **RemixStocks** — added (Academy, stock market) — description written from source
- [x] **Electricity Calculator** — added (Academy)

Still open:
- [ ] Confirm `role: "Team"` on **Nomi** and **RemixStocks** — inferred from multiple contributors in the Xcode project. Correct?
- [ ] Should **Mokura** move to Mobile, or stay Product? (Flutter app + Java API + dashboards)
- [ ] Add "Apple Developer Academy" to the **About** section as a credential?

## Anonymised freelance work — pending
Client work to show without naming the client. Both repos are **private**, so the
anonymisation actually holds (no public trace). Need the business domain to write an
honest generic title:

- [ ] **Atma Kitchen** (`Atma-Kitchen-Flutter` + `Atma-Kitchen-Laravel`) → Mobile, `role: "Freelance"`, no link. What kind of business? (bakery / catering / restaurant?)
- [ ] **Sistem Monitoring Trim** (`Sistem-Monitoring-Trim`, Vue) → Product, `role: "Freelance"`, no link. Monitoring what? (production line / vehicle / sensor?)

## Experience section — real data in, two gaps left
`src/data/experience.ts` + `Experience.tsx` (section `03 / Experience`) now use the
LinkedIn export: Apple Developer Academy @ BINUS, Rheem Indonesia, Garuda Insani,
UKDW teaching assistant (6 courses), Bangkit Academy, plus Education.

- [x] **Rheem Indonesia** — filled in: Odoo CRM ownership, business process mapping,
      product data sync between Odoo instances.
- [x] **Email fixed** — was `vitorizki37@email.com` (a typo, mail would have bounced),
      now `vitorizki37@gmail.com` across Contact, Footer, and the OG image.
- [x] **PT Garuda Insani Gigih Teknologi** — filled in: R&D on MRS, an Android clinic
      check-in app (face-based patient ID + checkup queue), verified from the repo.
- [x] **Freelance** — confirmed still ongoing, `2024 — now` is correct.

## Content — needs your input
- [x] ~~Obil Gameseed description~~ — resolved: it's **HellMinistrative**, a hell-themed typing game (description sourced from its itch.io page).
- [ ] **Pixide** not added yet — README is the default Next.js template. Repos: `pixide-arb-fe` / `-be` / `-sc`, live at `pixide-arb-fe.vercel.app`. Need 1 sentence.
- [ ] **dear-myself** not added yet — same reason. Live at `dear-myself.vercel.app`, has `dear-myself-contracts` (Solidity). Need 1 sentence.
- [ ] Decide favicon letter — currently **"V"** (`src/app/icon.svg`, `apple-icon.svg`). Options: keep V, or Y / YV.

## Assets
Paths and sizes are listed in `public/ASSETS.md`. All slots currently show generated
duotone placeholders, so nothing is broken until real files land.
- [ ] 18 project screenshots → `public/projects/*.jpg` (16:10, ~1200×750)
- [ ] Optional hero ambient video → `public/hero.webm` or `public/hero.mp4` (+ `hero-poster.jpg`)

## Attribution & permissions
The `role` field in `src/data/projects.ts` renders a badge on the card so credit is honest.
- [x] **BUPDA Serangan** — freelance → `role: "Freelance"`
- [x] **Sorajati** — freelance → `role: "Freelance"`
- [x] **HellMinistrative** — team project → `role: "Team"`

Still to decide:
- [ ] **Mokura** (Mobilitas Kursi Roda org) — freelance, team, or personal?
- [ ] The 7 Web3 hackathon projects — solo or team? Hackathons are usually teams; add `role: "Team"` where true.
- [ ] Freelance work is yours to show, but double-check no client NDA blocks naming **BUPDA** / **Sorajati** publicly.

## Backlog — other projects found on GitHub
Audited 34 public + ~46 private personal repos and 11 orgs. These were *not* included
but are viable additions if you want more depth:

**Web3 / DeFi**
- [ ] Axora Vault (`FE-axora-vault-fork` live at `fe-axora-vault-fork.vercel.app`, `forked-BE-axora-vault`)
- [ ] `wallet-roaster`, `vault-beacon-weaver`, `Defi-Vault`

**Automation / bots**
- [ ] `TugraTech/tamagotcha-script` — "Nuyul Tamagotcha" (Python)
- [ ] `discord-voice` (TypeScript bot)

**Product / tools**
- [ ] `Odoo-14`, `odoo-product-sync`, `odoo-postgree-injection` (more ERP work)
- [ ] `satusehat-api`, `laravel-shortlink`, `pdf-converter`
- [ ] `Simulator-Drone` (Kotlin) + `drone-simulator-api`
- [ ] `Mobilitas-Kursi-Roda/playwright-test-dashboard` — E2E live monitoring (could fold into Mokura card)

**Apps**
- [ ] `electricity-calculator-swiftui`, `RemixStocksApp` (Swift)
- [ ] `alfathoshi/Nomi` (Swift — contributed, not owned)

> Skipped as portfolio noise: university coursework (`Pemrograman-*`, `Project_0x_71190429`,
> `Soal-UG-*`, `Pertemuan4_*`, `TAS-SBD-CRUD`, `Skripsi`, `Bangkit2022`, etc.)

## Quality & features
- [ ] Contact form is `mailto:` only — wire a real form (Formspree / Resend) if you want submissions.
- [ ] Check mobile/responsive: preloader, marquee, filter chips, tilt (auto-off on touch).
- [ ] Optional sections: Experience/timeline, CV download button.
- [ ] SEO: `sitemap.xml` + `robots.txt`.

## Done
- [x] Migrated GSAP → Motion (`motion/react`) + Lenis smooth scroll
- [x] "Living Vintage Magazine" direction: Fraunces/Geist/Geist Mono, film grain, marquee tickers, editorial section numbering
- [x] Signature moments: preloader counter + curtain, custom cursor, Lenis scroll, text-mask reveal
- [x] Hero masthead typography background (drifting outline word)
- [x] Duotone → true-color on hover for profile photo and project cards (no zoom)
- [x] 3D cursor-following tilt (`Tilt` / `TiltCard`) — profile 7°, cards 9°
- [x] Asset-ready system: `AssetImage` + generated duotone/halftone SVG placeholders (never emoji)
- [x] Favicon (`icon.svg`) + auto-generated OG image (`opengraph-image.tsx`, `force-static`)
- [x] `prefers-reduced-motion` respected across preloader, tilt, reveals, marquees, and Lenis
- [x] Renamed all "Vito Rizki" → "Yohanes Vito" (monogram VR → YV)
- [x] Replaced 4 dummy projects with 18 real ones, descriptions sourced from repo READMEs
- [x] Category filter (All / Product / Web3 / Tinkering) with counts + Motion layout transitions
- [x] Project data extracted to `src/data/projects.ts` (typed, separate from UI)
