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


## [2026-12-24] - Cathedral Wave Engine: Wave 0 (Apex Reset & Gate) + Wave 1 (Vol I Preface & Ch. 1–3)
### Added
- **Automated Cathedral Gate (`scripts/cathedral_audit.py`)**: Enforces 5 deterministic invariants across every Wave — Gate A (`WHO_ASKED` defensive-framing block), Gate B (William's House `ridge_auditor.py`), Gate C (`mc_firewall.py` PII blocklist), Gate D (0 unresolved `[[wikilinks]]`, 0 broken internal `<Link href>`, forest link density), and Gate E (artifact/dev-jargon hygiene).
- **Worldline Ledger (`cathedral_time_snake.json`)**: Runebuilder-style Reverse-Destiny Pyramid & 4D Time Snake wave ledger tracking Waves 0–7.
- **Separated Debate Objections (`/apologetics/six-hard-questions/`)**: Moved the Six Foundational Questions into Apologetics (M3 Friction), refined out of verbatim Discord cadence into timeless, cross-linked prose, and linked prominently from `/apologetics/`.

### Changed
- **Sovereign Ambassador Apex (`/` & `/start-here/`)**: Stripped all `"Who asked?"` defensive copy (*"No sales funnel. No gimmicks."*, *"Wait—what is this?"*, etc.). Rebuilt `/start-here/` as a four-pillar walk into the living architecture of Materialist Christianity (What Is Real → Motion Is Real → Object/Subject/Sub-Object → Why Christ Stands at the Center → Explore the Forest).
- **Wave 1 Ingestion (Vol I Preface & Ch. 1–3 + `mc_vault.sqlite` NotebookLM Williamization)**: Deepened `AX-01` (`materialist-christianity-definition`), `AX-02` (`matter-precedes-hierarchy`), `AX-11` (`triadic-ontology-sub-object`), and `SC-01` (`genesis-1-to-2-creation-standard`) into standalone, richly interlinked reference entries covering the complete argument of Volume I Chapters 1–3.
- **Dirty-Cone Cross-Link Sweep**: Tightened inline links across `TH-01`, `TH-02`, `AP-12`, `SC-07`, and `AX-22`, eliminating every `<3` thin-link warning across all 42 published graph nodes.


## [2026-12-24] - Cathedral Wave Engine: Wave 2 (Volume I Ch. 4–6: Labor Value, Trust & Gmorknicity)
### Changed
- **Wave 2 Ingestion (Vol I Ch. 4–6 + `mc_vault.sqlite` NotebookLM Williamization)**: Deepened five core entries into standalone, deeply interlinked reference pages:
  - `AX-13` (`gmorknicity-and-spiralism.md`): Added full Sub-Object Resonance mechanics, the four-stage Gmorknic Coup (locate live field -> echo cadence -> extract without motion -> reverse current), whitewashed tombs (`Matt 23:27`), and Vol II Spiralism anti-animism boundary.
  - `TH-04` (`sin-hamartia-target-failure.md`): Grounded *hamartia* in Volume I Ch. 4's distinction between living moral labor sustaining life across rupture vs. hollowed extraction disguised as preservation.
  - `TH-05` (`forgiveness-and-debt-reset.md`): Integrated Jesus washing feet before betrayal (`John 13`), Peter's denial not terminating covenant, Jubilee debt cancellation (`Lev 25:10`), and continuity without erasure.
  - `TH-06` (`grace-and-capacity.md`): Connected *charis* and *paideuousa* (`Titus 2:12`) directly to unearned supply fueling moral labor vs. counterfeit steeples.
  - `TH-07` (`faith-and-works-unity.md`): Anchored *pistis* in Volume I Ch. 5's master framework—trust as the expectation of consequence and the universal commodity form without which labor degrades into coercion, dialogue into performance, and worship into fear.
- **Dirty-Cone Sweep**: Woven Wave 2 links directly into `AX-09` (`christian-substrate-thesis.md`) and `TH-03` (`resurrection-as-structural-law.md`), stamped Wave 2 complete in `cathedral_time_snake.json`.


## [2026-12-24] - Cathedral Wave Engine: Wave 3 (Volume I Ch. 7–9: Moral Capital, Dominant Form & Mammon)
### Added & Promoted (Published Graph Nodes: 42 → 45 / 91)
- **`SC-04`** (`content/scripture/amos-5-justice-and-weights.md`): Full 4-Wall Scripture entry (*bosaschem*, *mas'at-bar*, *kopher*, *mishpat*, *tsedaqah*, *nachal eitan* perennial stream vs. rigged temple song).
- **`SC-05`** (`content/scripture/psalms-46-and-82-fortress-and-court.md`): Full 4-Wall Scripture entry (*machaseh wa'oz*, *harpu*, *palletu/hatzilu*, *yimmotu mosdei aretz* — corrupt courts shaking social bedrock).
- **`SC-08`** (`content/scripture/matthew-6-24-mammon-two-masters.md`): Full 4-Wall Scripture entry (*oudeis dynatai*, *kyriois*, *douleuein*, *mamona* — incompatible master-systems mapped straight to Vol I Ch. 9's parallel histories).

### Changed
- **Deepened `AX-09`** (`content/wiki/core-axioms/christian-substrate-thesis.md`): Integrated Volume I Ch. 7 (*Bible as Moral Capital*), Ch. 8 (*Christianity as the Dominant Moral Form*), and Ch. 9 (*Capital & Trust: Parallel Histories*) into a complete standalone guide.
- **Dirty-Cone Sweep**: Woven direct inline links into `SC-07` and `TH-02`; stamped Wave 3 complete in `cathedral_time_snake.json`.


## [2026-12-24] - Cathedral Wave Engine: Wave 4 (Vol I Ch. 10–12 + Vol II Intro & Ch. 1–3 Bridge)
### Changed
- **Deepened `AX-10`** (`content/wiki/core-axioms/chemistry-vs-alchemy.md`): Integrated Volume II Ch. 1–3 (*Rediscovery Not Revelation*, *The Knack vs. The Blueprint*, cognitive history Animism → Mechanism → Physics → Dialectics, Paul the *architekton* in `1 Cor 3:10`) and Volume I Ch. 11 (*We're here to carry*).
- **Deepened `AX-12`** (`content/wiki/core-axioms/re-uptake-injection.md`): Added the *Three Vulnerabilities of Unformalized Instinct* (Aesthetic Reduction, Ideological Capture by the Two Gravities, The Memoir Trap), the stone-arch line of thrust, and Volume I Ch. 10's *Sub-Objectual Dialectic* (failing forward through rupture and measured reformation).
- **Refined `/start-here/`**: Added the *Knack vs. Blueprint* bridge uniting Volume I's structural unveiling with Volume II's transferable schematic.
- **Dirty-Cone Sweep**: Confirmed all 8 published dependents link back into `AX-10`/`AX-12` and tightened `TH-09` links into `SC-01` & `AX-12`; stamped Wave 4 complete in `cathedral_time_snake.json`.


## [2026-12-24] - Cathedral Wave Engine: Wave 5 (Vol II Ch. 4–7: Death of Animism, Cognitive Reversals & Fractal Self)
### Added & Promoted (Published Graph Nodes: 45 → 47 / 91)
- **`TH-13`** (`content/wiki/theology/soul-and-spirit-nephesh-pneuma.md`): Grounded Hebrew *nephesh chayah* (`Gen 2:7`) and *ruach/pneuma* (`Eccl 12:7`) in embodied biological life and the hard anti-animism boundary for silicon mirrors.
- **`AP-14`** (`content/apologetics/secular-academic/secular-myth-vs-survival-engineering.md`): Full steelman apologetics entry answering "Bronze-Age myth" dismissal via Alchemy Before Chemistry, Sabbath recovery (`Gen 2:2–3`), Jubilee debt/soil reset (`Lev 25`), anti-quota law (`Exod 5:7–8`), and the mechanical desert of sterile cynicism.

### Changed
- **Deepened `AX-14`** (`content/wiki/core-axioms/first-and-second-cognitive-reversals.md`): Integrated Vol II Ch. 4–6 (HADD Type I/II error, pareidolia, Inverted Mask Illusion, physics-as-grammar-of-morality analogues, grounding-grid/mechanical desert, belief as compression layer, *Aufhebung*, and `1 Cor 15:14` *kenon* cavitation).
- **Deepened `AX-22`** (`content/wiki/core-axioms/fractal-theory-of-self.md`): Integrated Vol II Ch. 7 (*Illusion of the Core / Post-Hoc Self*, *Distributed Dispositions*, *Social Fractal Mirror*) and cross-linked directly to `TH-13` & `AX-14`.
- **Dirty-Cone Sweep**: Woven `TH-13` & `AP-14` links into `SC-01`; stamped Wave 5 complete in `cathedral_time_snake.json`.


## [2026-12-24] - Cathedral Wave Engine: Wave 6 (Vol II Ch. 8–12: Proof = Our, Calibration, Prophecy, Kingdom & Pedalion)
### Added & Promoted (Published Graph Nodes: 47 → 51 / 91)
- **`TH-08`** (`content/wiki/theology/prayer-as-alignment.md`): Directional alignment grounded in `Matt 6:9–10`, `Jas 4:3`, `Luke 22:42`, plus Vol II Ch. 8–9's calibration mechanics (micrometer & certified gauge block, Whitworth three-plate scraping, Watt's flyball governor, Phase-Locked Loop damping).
- **`TH-10`** (`content/wiki/theology/prophecy-as-structural-trajectory.md`): Pattern literacy on the singular `N=1` timeline (`Isa 46:10`, `Amos 5:24`, `Jer 22:13`, `Matt 16:2–3`, the seasoned sailor reading dropping barometric pressure before the gale).
- **`TH-11`** (`content/wiki/theology/kingdom-of-god-eschatology.md`): Renewed concrete earth (`Matt 6:10`, `Rev 21:1–3`, `Isa 65:21–22`, `Rom 8:20–21`) where builders inhabit what they build and creation is freed from entropic decay.
- **`TH-12`** (`content/wiki/theology/free-will-as-pedalion-steering.md`): Real finite rudder steering (`Jas 3:4` *pedalion*, `Deut 30:19`, `Prov 16:9`) bounded by physical tail mass on the 4D Time Snake.

### Changed
- **Dirty-Cone Sweep**: Confirmed `AX-03`, `AX-04`, `AX-18`, and `AX-23` link cleanly into Wave 6 Theology, wove `TH-10` & `TH-11` directly into `SC-04` (`amos-5-justice-and-weights.md`), and stamped Wave 6 complete in `cathedral_time_snake.json`.


## [2026-12-24] - Cathedral Wave Engine: Wave 7 Capstone (Vol II Ch. 13–19 — Full Vol I & II Ingestion Complete)
### Added & Promoted (Published Graph Nodes: 51 → 55 / 91 | Core Axioms 23/23 | Theology 15/15 | Scripture 9/12)
- **`TH-14`** (`content/wiki/theology/suffering-as-structuring-force.md`): Pain as physical load-testing force revealing real yield points (`Rom 5:3–4` *thlipsis / hypomone / dokime*, `Heb 12:11`, timber-framer & white oak, hot-lead resistance, Appalachian flood solidarity vs. Gnostic trauma isolation).
- **`TH-15`** (`content/wiki/theology/church-and-living-community.md`): *Ekklesia* as called-out mutual-aid assembly (`Acts 2:42–45` *koinonia*, `1 Cor 12:25–26` *sympascho*), Well Water chain (`Rain → Soil → Aquifer → Well → Mouth`), AC grid synchronization, Genesis 26 well defense, and Christianity Under Empire.
- **`SC-02`** (`content/scripture/genesis-3-to-11-fall-and-monopoly.md`): Full 4-Wall Scripture entry (*beze'at appekha*, *demei achikha*, *lebenah* uniform brick, Babel's monopoly *shem* scattered to protect local households).
- **`SC-09`** (`content/scripture/parables-of-the-kingdom.md`): Full 4-Wall Scripture entry (Sower & re-entry *epistrepsosin*, Mustard Seed & Hidden Leaven *zyme*, Daily-Bread Vineyard *denarius*, and Vol II Epilogue's Parable of the Two Sons *metameletheis apelthen*).

### Changed & Verified
- **Dirty-Cone Sweep**: Verified `AX-05`, `AX-08`, `AX-11`, `TH-11`, and `AP-05` link cleanly into Wave 7 entries and linked `SC-01` directly forward to `SC-02`.
- **All 8 Waves (0–7) Complete**: Stamped Wave 7 complete in `cathedral_time_snake.json` — 100% of Volume I and Volume II fully ingested into the interlinked web forest, passing all 5 Cathedral Audit Gates with 0 failures and 0 warnings.
