# Materialist Christianity — Cathedral & Reference Library

A static Next.js 16 + Pagefind reference library serving `materialistchristianity.org`:

- **Front Door (`/start-here/`)** — Plain-spoken five-minute orientation and six straight answers grounded in Scripture.
- **Protected Online Library (`/books/`)** — Complete Volume I & II manuscripts decoded in memory inside a distraction-free, copy/save-hardened reader (paper themes, font controls, progress bar, local bookmarks).
- **Encyclopedia & Theology (`/wiki/`)** — Core axioms, theology, definitions, and cross-linked reference archive.
- **Apologetics Matrix (`/apologetics/`)** — Primary-source steelman engagement across 11 traditions.
- **Scripture Workbench (`/scripture/`)** — KJV baseline + Hebrew (OSHB) & Greek (SBLGNT/MorphGNT) morphology with 4-wall study structure.
- **Operator's Study Desk (`/desk/`)** — Live filterable workbench with one-click citations for debates, writing, and traffic telemetry.
- **Political Economy (`/redneck-dictatorship/`)** — Producer sovereignty and local planning rooted in Scripture.

## Local Development & Build

```bash
npm run dev      # local dev server
npm run build    # static export to out/ + Pagefind search index
```

## Traffic & Chapter Popularity (GoatCounter — Free, Zero Cookies)

Analytics are wired through [src/components/Analytics.tsx](src/components/Analytics.tsx) and [src/lib/siteConfig.ts](src/lib/siteConfig.ts).

To activate your dashboard (takes ~60 seconds):

1. Go to `https://www.goatcounter.com` and create a free site using code `materialistchristianity` (or your preferred code).
2. Add `materialistchristianity.org` as the site domain.
3. If you chose a different code than `materialistchristianity`, set `NEXT_PUBLIC_GOATCOUNTER_CODE=<your-code>` in your build environment.
4. Tracked automatically:
   - Every page and chapter view across the entire site.
   - Chapter reading milestones: `/events/book-read-50/<volume>/<slug>` and `/events/book-read-90/<volume>/<slug>`.

## Agent Alignment

See [WILLIAM_BOOT.md](WILLIAM_BOOT.md). Every new or edited article must pass:

```powershell
py -3 "C:\Users\ezrab\OneDrive\Desktop\William's House\house.py" check --file "<path>"
```
