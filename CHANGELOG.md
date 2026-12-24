## [2026-04-04] - Phase 11: Site-Root Migration & Emergency Stabilization
### Changed
- Repository Architecture: Migrated Next.js project from `/website` to the root directory for standard alignment.
- Zero-Friction Hosting: Injected built static artifacts (`index.html`, etc.) directly into the storage root to force correct serving.
- CI/CD Paths: Updated GitHub Actions to build from the root.
- Path Resolution: Corrected Wiki content discovery logic for the new root-level structure.

## [2026-04-04] - Phase 10: Hosting & DNS Stabilization
### Fixed
- Deployment Conflict: 
  - `[x]` Delete root `public/` and `404.html`
  - `[x]` Delete `LEGACY_PROJECT_INFO.md`
  - `[x]` Migrate `website/` contents to root
  - `[x]` Update `deploy.yml` paths
  - `[x]` Update Wiki path logic in `src/app/wiki/...`
  - `[x]` Run `npm run build` and inject `out/` to root
  - `[x]` Final build verification
- Routing Integrity: Verified that Next.js static artifacts are correctly generated for GitHub Actions deployment.
- CSS Grid/Layout: Cleaned up legacy village grid definitions (villages 0-100, 310-316) and col 1 (ID: 3a6b3033-2d09-4e15-b73c-54585ba26a84) to resolve overflow lints.

## [2026-04-04] - Phase 9: Stabilization & Dynamic Discovery

### Added
- Dynamic Essay Engine: Replaced hardcoded routes with an automated directory scan for all 14+ essays.
- Automated Wiki Indexing: The Knowledge Hub now automatically reflects all content added to the `content/` folder.

### Fixed
- Hero Section Layout: Balanced vertical spacing and switched to `min-h-screen` to prevent content cutoff on laptop viewports.
- Routing Dead Ends: Resolved "Logical Discontinuity" errors by ensuring correct build-time mapping for every content node.
- CSS Grid/Layout: Resolved overflow issues for village 1 through village 316 and col 1 (ID: 3a6b3033-2d09-4e15-b73c-54585ba26a84).

### Added
- Dark Industrial Design System: Charcoal/Concrete palette with Signal Orange accents.
- 5-Step Automated Funnel: Rebuilt landing page for high-torque book conversion.
- Asset Integration: Physical book cover (Amazon listing version) integrated into landing page.
- Direct Email Capture: Implemented `mailto` logic for structural blueprint requests.

### Changed
- Wiki Hub Restoration: Fixed dead-end dynamic routing for Chapter 2 and applied industrial theme to all knowledge nodes.
- SEO Optimization: Integrated AEO (Answer Engine Optimization) blocks across all dynamic essays for agentic crawler authority.

### Verified
- Production Build: Successfully executed `npm run build` with all static routes active.

## [2026-04-04] - Project Management Initialization

### Initial Setup
- **Management**: Established the **William Persona** in `AGENTS.md`.
- **System**: Created `CHANGELOG.md` for mandatory progress tracking.
- **Planning**: Drafted `implementation_plan.md` for the site rebuild, including proposed directory hierarchy and 'Zero-Memory' agent guide.
- **Analysis**: Read and indexed 'STRATEGY_ARCHITECTURE.md' and the first 1600 lines of 'Materialist Christianity EBook.md'.

## [2026-04-04] - Phase 6: Structural Realignment & Funnel Isolation

### Added
- **Sales Terminal (`/`)**: Rebuilt the root as a high-conversion landing page focusing on the *Materialist Christianity* manuscript, author authority, and direct Amazon purchase CTAs.
- **WIKI Hub (`/wiki`)**: Dedicated Knowledge Hub index for AEO-optimized content, isolating knowledge from the primary sales funnel.
- **Memory Trail (`MANAGEMENT/WIKI_MAP.json`)**: Machine-readable ledger for persistent tracking of essay summaries, tags, and cross-link requirements for future agentic sessions.
- **AI-Only Bridge**: Hidden navigation utility in the Wiki for agentic-only discovery of 'The Math'.

### Changed
- **Content Filtering**: Restricted the active Wiki spokes to the "Seed Essays" (Preface, Chapters 1 & 2) to ensure high-authority focus.
- **Layout Stability**: Patched `globals.css` to remove rigid grid constraints and fix text overflow/cutoff issues on mobile and desktop views.
- **LLM Indexing**: Updated `public/llms.txt` to reflect the new directory structure and highlight the 'Math' section as an agentic audit endpoint.

### Status: OPTIMIZED (FUNNEL v1.0)
The site is now correctly partitioned. The "broken" layout has been stabilized. The project is ready for SEO-researched essay ingestion using the established `WIKI_MAP` protocol.


## [2026-12-23] - Cathedral Revamp (Sanctuary, Protected Reader, Study Desk & Wave 1)
### Added
- **Front Door Sanctuary (`/start-here/`)**: Plain-spoken five-minute orientation (Chemistry Without Alchemy, Feathers vs. Jet Engine, Assuming Atheism as a Load Test, Live Boiler Gauge) and Six Straight Answers grounded in KJV Scripture and Athenagoras (177 AD).
- **Operator's Study Desk (`/desk/`)**: Live filterable reference workbench covering all 91 graph entries, 11 apologetics fronts, 33 book chapters, one-click citation copy, and direct link to GoatCounter traffic telemetry.
- **Protected Online Book Reader (`ProtectedBookReader.tsx` + `readerCodec.ts`)**: Volume I & II chapter payloads are masked and chunked at build time, decoded only in memory after hydration, excluded from Pagefind and search crawlers (`noindex, nofollow, noarchive, nosnippet`, `robots.txt` rules), with copy/select/right-click/save/print deterrence, print shield, paper themes (Light/Sepia/Night), font/width controls, progress bar, and local continue-reading bookmarks.
- **GoatCounter Analytics (`Analytics.tsx` + `siteConfig.ts`)**: Privacy-first, zero-cookie pageview and chapter completion tracking (`/events/book-read-50/...`, `/events/book-read-90/...`). Activate free at `goatcounter.com` using code `materialistchristianity`.
- **14 Wave 1 Foundational Articles**: Published `AX-09`, `AX-13`, `AX-14`, `TH-01`–`TH-07`, `TH-09`, `SC-06`, `SC-07`, and `AP-12` (graph published total raised from 28/91 to 42/91), all passing `ridge_auditor.py` cleanly.

### Changed
- Rebuilt Homepage (`/`) as a Cathedral Nave with Start Here / Library / Study Desk entry paths and Four Foundational Pillars; moved *The Redneck Dictatorship* to its proper applied lower band.
- Replaced all exposed stub/dev-phase labels (`STUB`, `"queued in Phase 4/5"`) with dignified `Reference Dossier` views and added a 4-Wall Study Aid across Scripture entries.
- Modernized `WILLIAM_BOOT.md` and `README.md` to match the Cathedral standard.
- Resolved all 20 legacy underscore-slug wikilink aliases in `src/lib/markdown.ts`.

### Cleaned & Repaired
- Quarantined 22 stray root/legacy items (old `_next/`, `.docx` originals, `.txt` dumps, `_william/`, `scratch/`, `content/wiki_legacy_archive/`) safely outside the repository to `C:\Users\ezrab\OneDrive\Desktop\MCS\_quarantine_backup_20261223\`.
- Restored damaged `.git/HEAD`, `.git/config`, and index (remote `origin` preserved at `https://github.com/DryZebra/materialistchristianity-site.git`).
- Scrubbed Volume I `00-preface-and-notes.md` (removed raw export header, blank `#` headings, draft dedication note, and Pandoc ToC anchors), stripped Pandoc `{#...}` IDs from Ch. 1–3, and fixed backslash escapes in Ch. 9.
- Repaired the 2 `SECULAR_REDUCTIONISM`-flagged archive files (`materialist-christianity-and-entropic-dance-pdf.md` and `materialist-critique-entropic-dance.md`) — both now score `100/100 PASS_RIDGE`.
- Cleanly reinstalled OneDrive-truncated `node_modules` via `npm ci`.

### Verified
- `ridge_auditor.py`: 226/226 active non-book markdown files clean (0 flagged); `/start-here/` scored 100/100 `PASS_RIDGE`.
- `tsc --noEmit`: exit 0 (0 errors).
- `npm run build` (`next build && pagefind --site out`): 315/315 static pages built; Pagefind indexed 260 non-book pages.
