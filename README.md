# Materialist Christianity

Static Next.js 16 + Pagefind reference library for `materialistchristianity.org`:

- **Orientation (`/start-here/`)** — Entering the architecture of Materialist Christianity: what is real, motion over static forms, triadic ontology, and Jesus Christ at the center of concrete history.
- **Encyclopedia & Theology (`/wiki/`)** — Interlinked core axioms, Christian doctrine, and definitions built to be explored independently.
- **Scripture Workbench (`/scripture/`)** — 4-Wall study entries pairing KJV baseline text with Hebrew (OSHB) and Greek (SBLGNT/MorphGNT) morphology tables.
- **Forensic Sources (`/sources/`)** — Primary-source historical, documentary, and translation studies held against Scripture.
- **Public Apologetics (`/apologetics/`)** — Primary-source steelman engagement across 11 traditions plus *Six Foundational Questions* (`/apologetics/six-hard-questions/`).
- **Online Library (`/books/`)** — Complete Volume I & II manuscripts decoded in memory inside a distraction-free online reading room (light, sepia, and night paper modes, adjustable type, local bookmarks).
- **Study Desk (`/desk/`)** — Live filterable index across all graph entries, apologetics fronts, and chapters with one-click citations.
- **Political Economy (`/redneck-dictatorship/`)** — Producer sovereignty and local planning rooted in Scripture.

## Local Development & Build

```bash
npm ci
npm run dev      # local dev server
npm run build    # static export to out/ + Pagefind search index
```

## Traffic Analytics (GoatCounter — Free, Zero Cookies)

Analytics are configured via `src/components/Analytics.tsx` and `src/lib/siteConfig.ts`.
Set `NEXT_PUBLIC_GOATCOUNTER_CODE` in your build environment if using a custom GoatCounter site code (defaults to `materialistchristianity`).
