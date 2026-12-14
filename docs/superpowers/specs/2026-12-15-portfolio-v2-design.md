# Portfolio v2: "Chaos to order" on the V2 template

Date: 2026-12-15. Owner: John Patrick Borabo.

## Intent and why
John is now Data & Automations Lead at AMS Management (Feb 2026 to present) and leads an assistant. The current site (hand-written HTML at `borabo-jp.github.io`) presents a solo specialist. The rebuild should make a client deciding whether to hire John, or a recruiter screening John, understand within a minute that he builds the systems that replace manual data work and can lead people to run them.

Audiences: clients hiring (Upwork, OnlineJobs, direct) and recruiters. Not the internal team.

## Goals
- A site that visibly tells the story "messy spreadsheet work becomes a tested, scheduled system, and a team can run it."
- Role, stack, CV download and contact reachable at any point on the page.
- Seven or eight case studies, each openable on its own URL, with no client or vendor names.
- Matches the updated CV (v3) and the LinkedIn About.
- Starts from the licensed template so the polish (sidebar, flow background, scroll scenes, sheets, light/dark, mobile drawer) is reused, not rebuilt.

## Non-goals
- Not a blog, no CMS, no backend, no analytics requirement.
- No invented proof: no fabricated client quotes, testimonials, logos, product film or metrics.
- Not rewriting template components that don't need it.

## Anti-goals (failure even if it works)
- Looks like the template with new words (no distinct scene).
- Any real client, brand, seller or vendor name, or real client data, anywhere in source, built output or images.
- Leftover "PLACEHOLDER" text, template demo pages or stock clips.
- A scene that is heavy enough to janks on a mid-range phone, or unreadable without motion (must have a reduced-motion version).

## Constraints
- Base: `brewed-ops/portfoliov2-template` (Vite 8, React 19, TypeScript strict, React Router 8, Tailwind v4, GSAP, Lenis, three.js). Licence: PolyForm Noncommercial plus additional permission for the owner's own portfolio, including freelance services. Must keep the "Required Notice" line in the repo licence and in the site footer. Fonts and npm packages keep their own licences.
- Hosting: GitHub Pages at `borabo-jp/borabo-jp.github.io`, replacing the current site. Needs a GitHub Actions build and an SPA fallback (`404.html`) for client-side routes. The template's nginx and header configs and the CSP hash script do not apply.
- Facts allowed on the site, all from the existing portfolio: 8+ years in data/reporting, 211,000-line macro replaced, 38-workbook weekly cycle, 801 tests across five tools. "50+ manual workflows automated" is stated by John as his own count (not derivable from the repos); it may appear as a headline stat, worded as his estimate of manual work automated across his career.
- "Amazon Ads" and "Sponsored Products" may be used as platform names, as on the current site. No client, brand, seller or vendor names; Walmart and Chewy are not named (use "retail marketplaces" for those).
- Role facts: Data & Automations Lead, AMS Management, Feb 2026 to present; Intelegencia ended Feb 2026. Contact and profile links as on the current site (personal email, Upwork, OnlineJobs). CV download is `John Patrick Borabo_CV v3.pdf` (already built at the repo root).

## Approaches considered
1. **Template content swap.** Fastest and lowest risk; the story would live only in words, so the site looks like the template.
2. **Template shell plus one custom hero scene. (Chosen.)** Keep sidebar, background, work grid, sheets, themes, mobile layout. Replace the template's flow-diagram scene with a new chaos-to-order scene. Moderate effort, one memorable scene, template polish intact.
3. **Heavily custom.** Most original, slowest, discards the polish being paid for.

Concept choice (decided by John from mockups): "B. Chaos to order", a scroll story, over "A. Control room" and "C. Hire sheet".

## Decisions John made
- Concept B, approach 2.
- Case studies: keep the existing five, add two or three new.
- Deploy replaces the live GitHub Pages site.
- CV exists only as a PDF; v3 built and added.

## Design

### Page order (Home, one long scroll)
1. **Hero:** "Automation & Data Systems" line adapted to the Lead role; one-sentence summary; buttons: See the work, Download CV.
2. **Chaos-to-order scene (new):** a grid of messy sheet cells (invented file names such as `Sheet7_v3`, `#REF!`, duplicate rows) fills the viewport. As the visitor scrolls it resolves, step by step, into the pipeline: source, validate, warehouse, report, then a final step labelled for the team ("documented, so a team can run it"). Each step shows one line of what it means and one proof point. Scroll-driven with GSAP ScrollTrigger on the template's existing scene mechanics.
3. **Work grid:** case-study tiles, each opening a sheet with its own URL (template mechanism).
4. **BPO career (new):** a short timeline built from the CV: TechMahindra (customer service, escalation, MIS reporting, 2017 to 2021), Ubiquity (operational risk, insights and MIS reporting, 2022 to 2024), Alorica (reporting analyst, 2024 to 2025), Intelegencia (2025 to Feb 2026), AMS Management (Feb 2026 to now). It carries the "how I got here" story: eight years inside BPO operations, the workforce and operational reporting that BPOs run on (daily performance, call traffic, staffing and attendance style reports; daily performance, absenteeism and the other common BPO reports, per John), automated first with Excel macros and VBA, then MS Access and Power BI, now pipelines and apps. Frames John as someone who understands the operations the data comes from.
5. **Capabilities and stack:** what John does and tools used (from the repo survey).
6. **About:** the broad About text, including leading the team.
7. **Contact plate:** email, Upwork, OnlineJobs, CV v3 download.

The template's sidebar stays and carries the CV and contact links on every page; on phones it becomes the top bar with a drawer.

### Case studies (work sheets)
Existing five (ported from `work/*.html`, diagrams reused from `assets/`): campaign launcher desktop app; weekly bid-optimisation automation; campaign-pausing desktop app; search-term audit desktop app; catalog alerting pipeline.
New, scrubbed, written from the repos: (1) multi-account reporting pipelines from shared-drive exports into BigQuery; (2) Apps Script KPI dashboards on BigQuery; (3) monthly inventory consolidation across about 15 sheets. A fourth on onboarding and SOPs for the assistant is optional if John wants the leadership angle shown as work.
Each sheet: problem, what was built, stack, one honest outcome figure where one exists, a hand-authored diagram.

### Content mapping (template `src/content/`)
`home.ts`, `automation.ts` (stages of the new scene), `work.ts`, `services.ts` (capabilities), `method.ts` (how he works: tested, scheduled, documented), `about.ts`, `tools.ts`, `contact.ts`, `faqs.ts` (short, real answers: hours overlap US mornings, engagement types). `proof.ts` and `showcase.ts` sections are removed from the route and nav, not left empty. `legal.ts`: short privacy note and the licence notice.

### Technical
- New scene component for the chaos-to-order animation; respects `prefers-reduced-motion` by showing the final resolved state as a static diagram.
- Static assets (images, cover variants) generated with the template's `make-image-variants.mjs`. Remove template demo pages, placeholder clips and unused fonts or images.
- `site.url` set to `https://borabo-jp.github.io`; `index.html` meta and `og:` tags updated.
- Pages workflow: `npm ci`, `npm run build`, upload `dist/`, plus a `404.html` copy of `index.html`.
- Work is done on a branch, previewed locally by John, then merged and published only after approval.

## Verification
Lint and `tsc -b` clean; template `check:*` scripts that still apply pass; production build previewed at desktop and phone widths in light and dark; reduced-motion state checked; scan of the repo and `dist/` for client, brand or vendor names and for "PLACEHOLDER"; live URL, a deep-linked work sheet and the CV link tested after deploy.

## Left to the builder
Exact copy wording within the facts above; the scene's cell count, timing and easing; tile order in the work grid; whether the optional onboarding case study is added; image treatment for case-study diagrams; the order of sidebar links.

## Calls made by the author (not decisions by John)
- Dropped Proof and Showcase sections.
- "Retail marketplaces" wording for non-Amazon channels.
- Final scene step about the team, and the reduced-motion fallback.

## Builder-check answers (added 2026-12-15)

Answered by the project:
- **Template access and build location:** the template is a public GitHub repo. v2 is built in `C:\Portfolio` on branch `portfolio-v2` in a git worktree, replacing the hand-written HTML in place. `borabo-jp.github.io` keeps deploying from this same repo; old files stay in history. The current site's "chaos to order" diagram is the origin of the concept: reuse its idea and wording, not its markup.
- **Source for the three new case studies:** the repos below. Use only the figures stated in them or listed under Constraints.
  - Reporting pipelines: GitHub repos `Chewy-BigQuery-Data`, `wld_pipeline`, `pomona_pipeline`, `bruizex_pipeline` (README: extract from Drive, transform, load to BigQuery; six accounts in the first). Names stay out of public copy.
  - Apps Script dashboards: GitHub repos `ams-dashboard` and `abs-kpi-dashboard` (HtmlService web apps over BigQuery).
  - Inventory consolidation: `C:\Monthly Inventory Snapshot` (README: about 15 brand sheets into one master, Apps Script with Node-tested modules).
- **Assets:** a portrait exists at `assets/img/portrait.jpg`; the five architecture SVGs exist in `assets/img/`. An older CV copy is at `assets/Borabo-CV.pdf` and is replaced by v3.
- **Required Notice text:** taken verbatim from the template's `LICENSE` ("Required Notice: Copyright (c) 2026 BrewedOps (https://github.com/brewed-ops/portfoliov2-template)"). Keep the template's LICENSE file in the repo and link to it from the footer.

Settled by the author (builder may change if a better option appears):
- **Site name, favicon, og image:** site name "John Patrick Borabo"; favicon and og image generated from the portrait and name; no logo or wordmark.
- **SPA fallback:** `404.html` copy of `index.html`, accepted. Link previews for sheet URLs use the site-wide og tags.
- **Team step in the scene:** non-numeric proof ("documented, tested, handed to an assistant to run"). No headcount or percentages.
- **Scene proof points:** source: 8+ years working with messy exports; validate: 801 automated tests across five tools; warehouse: BigQuery pipelines replacing spreadsheet backends (no number); report: weekly cycle over 38 workbooks with no bad uploads; team: as above. The 211,000-line macro sits in the hero and in its case study.
- **Diagrams:** the five existing SVGs are reused; the three new case studies get new hand-authored SVGs in the same style.

Open, needs John (see conversation): whether the words "Amazon Ads" may appear as a platform name; availability hours and engagement types for the FAQs; whether to show rates; the "50+ workflows" figure.

## John's answers (2026-12-15)
- Add a BPO-career section drawn from the CV, including his work as a workforce reporting analyst building and automating the reports typical of a BPO. Note: CV v2 lists his titles as MIS Reporting Analyst, Reporting Analyst, Business Insights Analyst and so on; no role is titled "Workforce Reporting Analyst". Resolved: the MIS Reporting Analyst and Reporting Analyst roles were in the Workforce department. The site keeps the CV titles and adds "Workforce" as the department (e.g. "MIS Reporting Analyst, Workforce"), and the BPO section names daily performance and absenteeism reporting plus "the other common BPO reports" without inventing further report names or figures.
- Hours: flexible, mostly night shift to match US time zones. FAQ wording: "Flexible hours; I mostly work nights (Philippine time) to match US business hours."
- Rates: not shown.
- Include "50+ manual workflows automated" as his stat.
- Platform names: "Amazon Ads" kept as a platform name.
