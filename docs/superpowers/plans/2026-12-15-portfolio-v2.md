# Portfolio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the hand-written portfolio at `borabo-jp.github.io` with a site built on the BrewedOps V2 template, telling a "chaos to order" scroll story, with eight case studies, a BPO career timeline, and CV v3.

**Architecture:** Start from the template's code (shell, sidebar, background, work bento and sheets, themes, mobile drawer) and change content in `src/content/*.ts`. Replace the template's booking-flow scene with one new scroll scene (`src/features/home/chaos/`), add one new Home section (career timeline), and remove the Manifesto, Proof and Showcase sections. A content-guard script enforces the no-client-names rule on source and on `dist/`.

**Tech Stack:** Vite 8, React 19, TypeScript strict, React Router 8, Tailwind v4, GSAP + ScrollTrigger, Lenis, Playwright (template's `check:*` scripts), GitHub Actions to GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-v2-design.md`

## Global Constraints

- Template licence: keep `LICENSE` unchanged; footer carries the line `Required Notice: Copyright (c) 2026 BrewedOps (https://github.com/brewed-ops/portfoliov2-template)` and links to the repo's `LICENSE`.
- Site identity: name "John Patrick Borabo"; role "Data & Automations Lead"; `site.url` = `https://borabo-jp.github.io`; location Antipolo City, Philippines, time zone `Asia/Manila`; email `Jaypeeborabo81@gmail.com`; links: Upwork profile, OnlineJobs.ph profile (URLs copied from `C:\Portfolio\index.html` on `main`).
- Allowed facts only: 8+ years in data and reporting; 211,000-line macro replaced; 38-workbook weekly cycle with no bad uploads; 801 automated tests across five tools; "50+ manual workflows automated" (John's own count); role dates AMS Management Feb 2026 to Present, Intelegencia Mar 2025 to Feb 2026, Alorica Apr 2024 to Feb 2025, Ubiquity Jan 2022 to Feb 2023 and Jul 2023 to Apr 2024, TechMahindra Mar 2017 to Oct 2021. No other numbers.
- "Amazon Ads" and "Sponsored Products" allowed as platform names. Forbidden anywhere in source or `dist/` (case-insensitive): `chewy`, `walmart`, `barkpotty`, `doggielawn`, `kittylawn`, `petipet`, `avalon`, `bruizex`, `pomona`, `striv`, `innovate`, `amvilab`, `buckle`, `garniyarn`, `sinova`, `daton`, `PLACEHOLDER`.
- Hours copy: "Flexible hours; I mostly work nights (Philippine time) to match US business hours." Rates are never shown.
- Reduced motion: the chaos scene shows its final resolved state as a static diagram.
- Titles from CV: MIS Reporting Analyst and Reporting Analyst carry the department "Workforce".
- No fabricated quotes, logos, clips or testimonials. Proof and Showcase sections are removed from routes, sidebar, search and sitemap.

## Review Focus

1. Deep link and refresh on `/work/<id>` on GitHub Pages: must load the sheet (via `404.html` fallback), and an unknown path must show a not-found state, not a blank page. (Task 9)
2. Phone width (390px): scene and sheets readable, no horizontal scroll, drawer closes by swipe. (Tasks 4, 5)
3. `prefers-reduced-motion`: scene shows resolved diagram, no pinned scroll hijack. (Task 4)
4. Light and dark themes: scene mess cells and resolved flow both legible in each. (Task 4)
5. Long copy and 8 case studies: bento tiles and sheet text do not overflow or truncate mid-word. (Task 5)

---

### Task 1: Scaffold branch and import the template

**Files:**
- Create: worktree `C:\Portfolio\.worktrees\portfolio-v2` on branch `portfolio-v2` (add `.worktrees/` to `.gitignore`)
- Create in worktree: all template files from `https://github.com/brewed-ops/portfoliov2-template` (no `.git`), keeping `LICENSE`, `.nojekyll`
- Delete in worktree: old site files `index.html` (replaced by the template's), `work/`, `assets/`, `_partials.html`, `README.md` (rewritten)

**Interfaces:** Produces: a worktree where `npm run dev` serves the unchanged template on port 5190 and `npm run build` passes. The old site's content stays readable at `C:\Portfolio` (branch `main`) for porting.

- [ ] **Step 1:** Use superpowers:using-git-worktrees to create the worktree and branch `portfolio-v2` from `main`.
- [ ] **Step 2:** `git clone --depth 1` the template into a scratch dir, copy everything except `.git` into the worktree, keeping the template's `LICENSE`. Copy `John Patrick Borabo_CV v3.pdf` from the repo root into `public/John-Patrick-Borabo-CV.pdf` and delete both old CV PDFs from the worktree.
- [ ] **Step 3:** Run `npm ci && npm run build`. Expected: exit 0.
- [ ] **Step 4:** Rewrite `README.md` (what this is, `npm run dev|build|check:*`, licence and attribution paragraph, the "no client data" rule from the old README).
- [ ] **Step 5:** Commit: `chore: import BrewedOps V2 template as portfolio v2 base`.

### Task 2: Content guard (written first, expected to fail)

**Files:**
- Create: `scripts/check-content.mjs`
- Modify: `package.json` (script `"check:content": "node scripts/check-content.mjs"`)

**Interfaces:** Produces: `npm run check:content` scanning `src/`, `public/` text files, `index.html` and, if present, `dist/` for the forbidden strings in Global Constraints. Exit 1 with `file:line:term` lines on any hit, exit 0 and `content clean` otherwise. Binary files (images, fonts, video, pdf) are skipped; svg and html are scanned. `LICENSE` and `README.md` are excluded.

- [ ] **Step 1:** Write the script. Self-test: run `node scripts/check-content.mjs --self-test`, which scans an in-memory sample containing `Chewy` and `PLACEHOLDER` and must report both (exit 0 only if both are caught).
- [ ] **Step 2:** Run `npm run check:content` on the fresh template. Expected: FAIL listing many `PLACEHOLDER` hits (this is the to-do list).
- [ ] **Step 3:** Commit: `test: add content guard for client names and placeholders`.

### Task 3: Identity, shell and routes

**Files:**
- Modify: `src/content/site.ts`, `src/content/legal.ts`, `src/content/contact.ts`, `src/content/faqs.ts`, `src/content/tools.ts`, `src/app/routes.ts`, `src/app/router.tsx`, `src/features/home/sections.ts`, `src/components/page/SiteFooter.tsx`, `index.html`
- Create: `public/images/profile/avatar.webp`, `avatar-224.webp`, favicon and `og` image generated from the old `assets/img/portrait.jpg` (read from `main`) with `scripts/make-image-variants.mjs` and `scripts/make-og-image.mjs`
- Delete: `src/features/proof/`, `src/features/showcase/`, `src/content/proof.ts`, `src/content/showcase.ts`, `scripts/check-proof.mjs`, `scripts/check-showcase.mjs`, matching `package.json` scripts, `public/demos/`, `public/media/`, `deploy/`, `scripts/csp-hash.mjs`, `scripts/audit/csp-harness.mjs`

**Interfaces:** Produces: `site` export values per Global Constraints; `homeSectionList` (in `sections.ts`) ends up, after Task 4 and 6, as ids `hero, chaos, work, career, services, about, contact`. In this task set it to `hero, automation, work, services, about, contact` (manifesto, proof, showcase removed) so the build stays green.

- [ ] **Step 1:** Set `site.ts` values (name, brand parts `['John Patrick', 'Borabo']`, role, url, email, location, `countryCode: 'PH'`, `timeZone: 'Asia/Manila'`, `timePlace: 'in Antipolo'`, avatar paths). `socials`: LinkedIn (John's profile URL from the CV/old site if present, else omit), GitHub (`https://github.com/borabo-jp`), Upwork, OnlineJobs. Remove `certification` usage from About and sidebar if John has none.
- [ ] **Step 2:** Remove proof and showcase routes from `routes.ts`, `router.tsx`, `sections.ts`; delete the files listed above; drop `csp:check` and `check:proof|showcase` scripts.
- [ ] **Step 3:** Footer: add the Required Notice line with link to `https://github.com/brewed-ops/portfoliov2-template/blob/main/LICENSE`. Update `index.html` title, description and `og:` tags for the new site.
- [ ] **Step 4:** `contact.ts`: email, Upwork, OnlineJobs, CV download link `/John-Patrick-Borabo-CV.pdf` (label "Download CV"). `faqs.ts`: three entries: "What hours do you work?" (hours copy from Global Constraints), "What do you build?" (one sentence from the About text), "How do I get in touch?" (email and profiles). John has not stated engagement types, so make no claim about contract, retainer or full-time. No rates entry. `legal.ts`: privacy note matching that no analytics or tracking is used, plus licence notice.
- [ ] **Step 5:** `npm run build && npm run lint`. Expected: pass. Commit: `feat: site identity, routes and footer notice`.

### Task 4: Chaos-to-order scene

**Files:**
- Create: `src/content/chaos.ts`, `src/features/home/chaos/chaos-model.ts`, `src/features/home/chaos/ChaosSection.tsx`, `src/features/home/chaos/chaos-scene.ts`, `src/features/home/chaos/chaos.css`, `scripts/chaos-model.test.mts`, `scripts/check-chaos.mjs`
- Modify: `src/features/home/sections.ts` (replace `automation` entry with `{ id: 'chaos', Component: ChaosSection }`), `package.json` (scripts `test:model` = `node --experimental-strip-types --test scripts/chaos-model.test.mts`, `check:chaos`)
- Delete: `src/features/home/automation/`, `src/content/automation.ts`, `scripts/check-automation.mjs`, `src/features/home/manifesto/`, `scripts/check-manifesto.mjs`

**Interfaces:**
- Produces in `chaos-model.ts` (pure, no imports):
  `export type SceneState = { mess: number; active: number; revealed: number }`
  `export function sceneState(progress: number, stageCount: number): SceneState`
  Contract: `progress` clamps to 0..1. `mess` is 1 at progress 0 and falls linearly to 0 by progress 0.35 (never negative). `revealed` is the count of stages shown, 0 at progress <= 0.2, `stageCount` at progress >= 1, increasing by one per equal slice of 0.2..1. `active` is `max(0, revealed - 1)`.
- Produces in `chaos.ts`: `export type ChaosStage = { id: string; name: string; line: string; proof: string }` and `export const chaosScene = { eyebrow: string; title: string; mess: string[]; stages: ChaosStage[]; closing: string }`.
- Stage copy (exact): `source` "Messy source" / "Exports, spreadsheets and macros nobody dares touch." / "8+ years inside them"; `validate` "Validate" / "Rules and tests catch the problem before it ships." / "801 automated tests across five tools"; `warehouse` "Warehouse" / "One queryable home in BigQuery instead of a folder of exports." / "Pipelines replace spreadsheet backends"; `report` "Report" / "Scheduled reports, dashboards and alerts that arrive on their own." / "38-workbook weekly cycle, no bad uploads"; `team` "Team" / "Documented, so a team can run it." / "Tested, written up and handed to an assistant to run". `title`: "Row 1183. #REF!. Sheet7_v3." `closing`: "I turn that into this. Then I teach a team to run it." `mess`: 24 invented cell labels such as `Sheet7_v3`, `#REF!`, `Copy of final (2)`, `row 1183`, `=VLOOKUP(…)`, `duplicate?`, `N/A`, `#VALUE!` (no real names).
- Consumes: `useScrollScene(ref, scene)` from `@/hooks/use-scroll-scene`; `gsap`, `MOTION_CONDITIONS` from `@/lib/motion/gsap` (template pattern as in the deleted automation scene).

- [ ] **Step 1: Write failing model tests** in `scripts/chaos-model.test.mts`, using `node:test` and `assert`: `sceneState(0,5)` equals `{mess:1,active:0,revealed:0}`; `sceneState(0.35,5).mess === 0`; `sceneState(0.5,5).revealed` is between 1 and 4; `sceneState(1,5)` has `revealed:5, active:4`; `sceneState(-3,5)` equals `sceneState(0,5)`; `sceneState(9,5)` equals `sceneState(1,5)`; revealed never decreases across 0..1 in 0.01 steps.
- [ ] **Step 2:** Run `npm run test:model`. Expected: FAIL (module missing). If the Node version lacks `--experimental-strip-types`, use `npx tsx --test` and change the script accordingly.
- [ ] **Step 3:** Implement `sceneState` to satisfy the tests. Run `npm run test:model`; Expected: PASS.
- [ ] **Step 4:** Write `chaos.ts` with the exact copy above and `ChaosSection.tsx`: one `<section id="chaos">` that is CSS-sticky and scroll-pinned like the template's automation section; renders the mess grid (`mess` labels as cells) and the five stages as nodes joined by a line; `chaos-scene.ts` drives it from `sceneState` via ScrollTrigger progress, setting CSS custom properties (`--mess`, `--revealed`). Under `reduce` or no-smooth conditions render the resolved state (all stages shown, mess hidden) with no pinning. Stage text is in the DOM at all times (for accessibility and no-JS); only styling changes with progress. Light and dark colors come from existing tokens in `src/styles/tokens.css`.
- [ ] **Step 5: Write `scripts/check-chaos.mjs`** in the style of the deleted `check-automation.mjs` (Playwright, `BASE` env, `goTo(page, p)` scroll helper). Assertions: at p=0 the mess cells are visible and zero stages revealed; at p=1 five stages revealed and the closing text visible; with `reducedMotion: 'reduce'` emulation all five stages visible without scrolling; at 390px width `document.documentElement.scrollWidth <= 390`; screenshots in light and dark to `scripts/out/chaos/`.
- [ ] **Step 6:** Run `npm run dev` in the background, then `npm run check:chaos`. Expected: all PASS. Review screenshots; fix any overlap or unreadable contrast.
- [ ] **Step 7:** Commit: `feat: chaos-to-order scroll scene`.

### Task 5: Hero and eight case studies

**Files:**
- Modify: `src/content/home.ts` (hero, section titles, `workSection`, `workChapters`), `src/content/schema.ts` (`WorkChapter`), `src/features/home/work/WorkSheet.tsx`, `src/features/hero/` content wiring as needed, `scripts/check-work-sheet.mjs`
- Create: `public/images/work/*.svg` (five ported from `main:assets/img/*-arch.svg`, three new), `public/images/work/*.webp` cover variants via `scripts/make-image-variants.mjs` where the bento needs raster covers

**Interfaces:**
- Produces (schema addition): `WorkChapter` gains `story?: { problem: string; built: string; outcome?: string }` and `stack?: string[]`. `WorkSheet` renders `story` as three labelled paragraphs ("The problem", "What I built", "The outcome", omitted when absent) and `stack` as a chip row. Existing `lead`, `description`, `tile` still used. Each case study is one chapter with `lead` = its diagram.
- Chapter ids and titles (exact): `campaign-launcher` "Replacing a 211,000-line Excel macro with a tested campaign generator"; `bid-optimisation-autorun` "Automating a 38-workbook weekly bid cycle without a single bad upload"; `campaign-pausing-tool` "Automating a weekly pause pass across 38 client accounts without ever touching the source file"; `search-term-audit` "Finding where an advertiser bids against themselves"; `catalog-alerting` "Catching catalog problems automatically instead of stumbling into them"; new: `reporting-pipelines` "Turning shared-drive exports into BigQuery reporting"; `kpi-dashboards` "Live brand KPI dashboards on BigQuery with Apps Script"; `inventory-consolidation` "One monthly inventory snapshot instead of fifteen files".
- Hero copy: eyebrow "Data & Automations Lead"; headline "I turn messy data work into systems a team can run."; stats row: `8+` "years in data and reporting", `50+` "manual workflows automated", `801` "automated tests across five tools"; buttons "See the work" (to `#work`) and "Download CV".

- [ ] **Step 1 (test first):** Extend `scripts/check-work-sheet.mjs` to assert: Home shows 8 work tiles; opening `/work/reporting-pipelines` shows headings "The problem" and "What I built"; the sheet URL survives reload; Escape or back closes it. Run `npm run check:work-sheet`. Expected: FAIL.
- [ ] **Step 2:** Add the schema fields and `WorkSheet` rendering. Port the five existing studies' text from `C:\Portfolio\work\*.html` on `main` (condense to problem, built, outcome plus stack chips), keeping every figure as written there and nothing new. Write the three new studies from the sources in the spec's builder-check section (repos `Chewy-BigQuery-Data` and the other pipeline repos for reporting-pipelines, `ams-dashboard` and `abs-kpi-dashboard` for kpi-dashboards, `C:\Monthly Inventory Snapshot` for inventory-consolidation); describe, scrub, and state no figure beyond Global Constraints, except structural facts found in those READMEs (for example "about 15 sheets"; for pipelines say "several brand accounts", not a count).
- [ ] **Step 3:** Draw the three new diagrams as hand-authored SVGs matching the old five's style (copy their palette and stroke rules). Ensure SVGs contain no forbidden strings.
- [ ] **Step 4:** Set hero copy, section titles in `homeSections`, and `workSection` intro in `home.ts`.
- [ ] **Step 5:** Run `npm run check:work-sheet` and `npm run check:home`. Expected: PASS (update `check-home.mjs` expectations for the removed sections).
- [ ] **Step 6:** Commit: `feat: hero and eight case studies`.

### Task 6: BPO career section

**Files:**
- Create: `src/content/career.ts`, `src/features/home/career/CareerSection.tsx`, `src/features/home/career/career.css`, `scripts/check-career.mjs`
- Modify: `src/features/home/sections.ts` (insert `{ id: 'career', Component: CareerSection }` after `work`), `src/app/routes.ts` (sidebar entry pointing at section `career`, label "Career"), `package.json` (`check:career`)

**Interfaces:** Produces: `export type CareerEntry = { company: string; role: string; department?: string; start: string; end: string; summary: string }` and `export const career: { eyebrow: string; title: string; lede: string; entries: CareerEntry[] }` with entries newest first:
AMS Management "Data & Automations Lead" Feb 2026 to Present; Intelegencia "Brand/Data Support Specialist" Mar 2025 to Feb 2026; Alorica "Reporting Analyst" (department "Workforce") Apr 2024 to Feb 2025; Ubiquity "MIS Reporting Analyst" (department "Workforce") Jul 2023 to Apr 2024; Ubiquity "Business Insights Analyst" Jun 2022 to Feb 2023; Ubiquity "Operational Risk Analyst" Jan 2022 to Jun 2022; TechMahindra "MIS Reporting Analyst" (department "Workforce") Apr 2019 to Oct 2021; TechMahindra "Escalation Specialist" Oct 2018 to Apr 2019; TechMahindra "Customer Service Associate" Mar 2017 to Oct 2018.
Summaries come from CV v3 bullets (shortened; no new claims). `lede`: "Eight years inside BPO operations: the workforce and operational reporting a contact center runs on, built and then automated." The Workforce entries' summaries mention daily performance and absenteeism reporting and "the other common BPO reports".

- [ ] **Step 1 (test first):** `scripts/check-career.mjs` (Playwright, template style): `#career` exists; has 9 entries; first entry text contains "AMS Management" and "Feb 2026"; the Alorica entry contains "Workforce"; page contains the strings "daily performance" and "absenteeism"; no horizontal scroll at 390px. Run it: FAIL.
- [ ] **Step 2:** Implement content and component (vertical timeline, newest first, uses existing tokens and `useScrollScene` for a simple reveal that respects reduced motion). Run `npm run check:career`: PASS.
- [ ] **Step 3:** Commit: `feat: BPO career timeline section`.

### Task 7: Capabilities, method, about, tools

**Files:** Modify `src/content/services.ts`, `method.ts`, `about.ts`, `tools.ts`, `src/content/home.ts` (`homeSections` titles), `scripts/check-services.mjs`, `scripts/check-about.mjs`.

**Interfaces:** Consumes the template's `Service`, `MethodStep`, `ToolMark` types. Produces: services (exact six names): "Internal tools", "Data pipelines and warehousing", "Reporting and dashboards", "Workflow automation and alerts", "Spreadsheet and macro modernisation", "Team enablement and documentation". Method (three steps): "Understand the manual work", "Build it tested and scheduled", "Document it and hand it over". About text: the broad LinkedIn About from this conversation (the 1,100-character version), plus the leadership line "I lead the data and automation function and train the people who run it." Tools: BigQuery, SQL, Python, TypeScript, React, Electron, Google Apps Script, VBA, PowerShell, Power BI, Looker Studio, Excel, Google Sheets, Cloud Run (marks from `@phosphor-icons` or text chips if the template's `ToolMark` requires images and none exist; do not add third-party logo files).

- [ ] **Step 1:** Update the two check scripts' expectations (service count 6, method steps 3, About contains the leadership sentence). Run `npm run check:services && npm run check:about`: FAIL.
- [ ] **Step 2:** Write the content. Run both checks: PASS. `npm run build`: PASS.
- [ ] **Step 3:** Commit: `feat: capabilities, method, about and tools content`.

### Task 8: Full verification pass

**Files:** none new; fixes land where defects are.

- [ ] **Step 1:** `npm run lint && npm run build && npm run test:model`. Expected: all exit 0.
- [ ] **Step 2:** Start `npm run preview` (port 5191) and run `BASE=http://localhost:5191 npm run check:sidebar check:home check:background check:work-sheet check:services check:about check:contact check:chaos check:career` (each script in turn). Expected: all PASS.
- [ ] **Step 3:** `npm run check:content` (now also scans `dist/`). Expected: `content clean`. Fix every hit at its source.
- [ ] **Step 4:** Use the browser tools to screenshot Home, one work sheet, Career and Contact at 1440px and 390px in light and dark; read each image and fix overflow, contrast or clipping. Confirm the footer Required Notice and CV download (opens a 2-page PDF with "AMS Management").
- [ ] **Step 5:** Commit any fixes: `fix: verification pass`.

### Task 9: Deploy workflow and fallbacks (push only after John approves a preview)

**Files:**
- Create: `.github/workflows/pages.yml`, `scripts/spa-fallback.mjs`
- Modify: `package.json` (`"postbuild"` also runs `node scripts/spa-fallback.mjs`), `src/app/router.tsx` (catch-all route renders a not-found page with a link home)

**Interfaces:** Produces: `scripts/spa-fallback.mjs` copies `dist/index.html` to `dist/404.html`. Workflow: on push to `main`, `npm ci`, `npm run build`, `actions/upload-pages-artifact` with `dist`, `actions/deploy-pages`; permissions `pages: write, id-token: write, contents: read`.

- [ ] **Step 1 (test first):** Add to `check-home.mjs`: visiting `/no-such-page` shows a not-found heading and a "Back home" link (FAIL first), and after `npm run build` the file `dist/404.html` exists and equals `dist/index.html` byte for byte.
- [ ] **Step 2:** Implement the catch-all, the fallback script and the workflow. Run build and the check: PASS.
- [ ] **Step 3:** Stop here. Present the local preview to John (dev URL and screenshots) and wait for explicit approval. Do not push, merge, or change Pages settings before that.
- [ ] **Step 4 (after approval only):** Merge `portfolio-v2` into `main`, push, set Pages source to "GitHub Actions" (`gh api -X PUT repos/borabo-jp/borabo-jp.github.io/pages -f build_type=workflow`), watch the run with `gh run watch`.
- [ ] **Step 5:** Verify live: `https://borabo-jp.github.io/` loads, `/work/reporting-pipelines` loads on hard refresh, `/no-such-page` shows not-found, CV link downloads, `check:content` against the live HTML (curl the pages) is clean.
