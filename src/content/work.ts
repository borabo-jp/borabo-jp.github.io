import type { WorkChapter } from './schema'

/**
 * The case studies, in bento order. Each is a single-build chapter: a diagram, the problem, what was
 * built, the outcome and the stack. The bento's grid areas in features/home/work/work.css are keyed by
 * these ids. Client and vendor names are deliberately absent (npm run check:content enforces it).
 */
export const workChapters: WorkChapter[] = [
  {
    id: "campaign-launcher",
    title: "Replacing a 211,000-line Excel macro with a tested campaign generator",
    line: "A legacy Excel/VBA workbook of about 211,000 lines.",
    count: 1,
    unit: "desktop app",
    description: "The 211,000-line macro is replaced by a tested app the team starts by double-clicking one file.",
    items: [],
    lead: { src: '/images/work/campaign-launcher-ui.png', alt: "Search term gaps screen of the desktop campaign tool, shown with invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/campaign-launcher-ui.png', alt: "Search term gaps screen of the desktop campaign tool, shown with invented demo data", width: 1600, height: 900 },
    gallery: [{ src: '/images/work/campaign-launcher-overview.png', alt: "Overview with the launch and audit step guides and account health strip, invented demo data", width: 1600, height: 900 }, { src: '/images/work/campaign-launcher-products.png', alt: "Products step of the launch flow with bulk edit, invented demo data", width: 1600, height: 900 }],
    story: { problem: "Campaign setup for Amazon Sponsored Products ran through a legacy Excel/VBA workbook of about 211,000 lines.", built: "A Windows desktop app that turns a spreadsheet of products and keywords into upload-ready Amazon Sponsored Products bulk files: a tested reimplementation of the workbook.", outcome: "The 211,000-line macro is replaced by a tested app the team starts by double-clicking one file." },
    stack: ["Electron", "React", "TypeScript", "Vite"],
  },
  {
    id: "bid-optimisation-autorun",
    title: "Automating a 38-workbook weekly bid cycle without a single bad upload",
    line: "Scheduled automation for the weekly bid cycle.",
    count: 1,
    unit: "automation",
    description: "A 38-workbook weekly cycle that runs on schedule without a single bad upload.",
    items: [],
    lead: { src: '/images/work/bid-optimisation-autorun-ui.png', alt: "Weekly prep run across brands: per-brand results and a format-change warning, invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/bid-optimisation-autorun-ui.png', alt: "Weekly prep run across brands: per-brand results and a format-change warning, invented demo data", width: 1600, height: 900 },
    gallery: [{ src: '/images/work/bid-optimisation-panel.png', alt: "Control panel before a weekly run: per-brand status checks, invented demo data", width: 1600, height: 900 }, { src: '/images/work/bid-optimisation-log.png', alt: "Run log comparing this week against the last, invented demo data", width: 1600, height: 900 }],
    story: { problem: "The weekly Sponsored Products and Sponsored Display bid-optimisation cycle meant working through a fleet of client workbooks by hand.", built: "Scheduled VBA and PowerShell automation that runs the whole cycle across the workbook fleet, driving Excel through COM from Windows Task Scheduler.", outcome: "A 38-workbook weekly cycle that runs on schedule without a single bad upload." },
    stack: ["VBA", "PowerShell", "Task Scheduler", "Excel COM"],
  },
  {
    id: "kpi-dashboards",
    title: "Live brand KPI dashboards on BigQuery with Apps Script",
    line: "Agency-wide KPIs in one web app.",
    count: 1,
    unit: "web app",
    description: "Agency-wide brand KPIs in one place, backed by the warehouse instead of copy-paste.",
    items: [],
    lead: { src: '/images/work/kpi-dashboards-ui.png', alt: "Brand advertising dashboard (BigQuery on Apps Script), invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/kpi-dashboards-ui.png', alt: "Brand advertising dashboard (BigQuery on Apps Script), invented demo data", width: 1600, height: 900 },
    gallery: [{ src: '/images/work/kpi-dashboards-detail.png', alt: "Brand performance charts: revenue against goal, organic against ad sales, TACoS and traffic, shown with invented demo data", width: 1600, height: 900 }, { src: '/images/work/kpi-dashboards-changes.png', alt: "Momentum dashboard: accounts grouped by money at risk, shown with invented demo data", width: 1600, height: 900 }, { src: '/images/work/kpi-dashboards-momentum.png', alt: "Momentum dashboard account page with trend charts, shown with invented demo data", width: 1600, height: 900 }],
    story: { problem: "Account teams needed one live view of brand and campaign KPIs, not a sheet per account.", built: "Google Apps Script web apps in plain HTML, CSS and JavaScript with no build step, reading materialised BigQuery tables: an all-brands table, brand pages with performance and advertising tabs, alerts, and a view of which top campaigns are losing momentum.", outcome: "Agency-wide brand KPIs in one place, backed by the warehouse instead of copy-paste." },
    stack: ["Google Apps Script", "BigQuery", "JavaScript", "HtmlService"],
  },
  {
    id: "macro-report-automation",
    title: "One-click Excel macro reports: an hour of manual work down to seconds",
    line: "A button in Excel builds the whole report.",
    count: 1,
    unit: "excel macro",
    description: "The team clicks one button in Excel and the daily report is built in seconds instead of about an hour of manual work.",
    items: [],
    lead: { src: '/images/work/macro-report-automation-ui.png', alt: "Excel workbook with a Generate report button and a finished daily performance report, shown with invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/macro-report-automation-ui.png', alt: "Excel workbook with a Generate report button and a finished daily performance report, shown with invented demo data", width: 1600, height: 900 },
    story: { problem: "Daily BPO performance and absenteeism reports were rebuilt by hand every day: paste the extracts, fix the formulas, format the sheets, which took about an hour each.", built: "VBA macros that read the raw extracts, validate them, build the summary tables and charts, apply the formatting and save the finished report, all from one button in Excel.", outcome: "The report is ready in seconds. The team clicks one button instead of spending about an hour of manual work, and every report comes out in the same format." },
    stack: ["Excel","VBA","MS Access"]
  },
  {
    id: "looker-dashboard-demo",
    title: "A Looker Studio operations dashboard on BigQuery",
    line: "One live view of the numbers a team checks every morning.",
    count: 1,
    unit: "dashboard",
    description: "A live Looker Studio dashboard over BigQuery tables, so the numbers are always current and nobody rebuilds a deck.",
    items: [],
    lead: { src: '/images/work/looker-dashboard-demo-ui.png', alt: "Looker Studio style operations dashboard with scorecards, trend line and a breakdown table, shown with invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/looker-dashboard-demo-ui.png', alt: "Looker Studio style operations dashboard with scorecards, trend line and a breakdown table, shown with invented demo data", width: 1600, height: 900 },
    story: { problem: "Operational numbers lived in separate sheets and were pasted into slides each week.", built: "A Looker Studio report on materialised BigQuery tables: headline scorecards, trend charts, a date control and a breakdown table that anyone can filter.", outcome: "One link replaces the weekly copy-paste, and the numbers match the warehouse." },
    stack: ["Looker Studio","BigQuery","SQL"]
  },
  {
    id: "power-bi-demo",
    title: "A Power BI workforce report with drill-down",
    line: "Workforce reporting that answers the next question.",
    count: 1,
    unit: "dashboard",
    description: "A Power BI report that drills from headline attendance and service levels down to the team and day.",
    items: [],
    lead: { src: '/images/work/power-bi-demo-ui.png', alt: "Power BI style workforce report with attendance, service level and a team breakdown, shown with invented demo data", width: 1600, height: 900 },
    tile: { src: '/images/work/power-bi-demo-ui.png', alt: "Power BI style workforce report with attendance, service level and a team breakdown, shown with invented demo data", width: 1600, height: 900 },
    story: { problem: "Workforce leaders saw attendance and service levels only in static daily extracts.", built: "A Power BI model over the daily extracts with measures for attendance, absenteeism and service level, plus drill-down from site to team to day.", outcome: "Leaders see the headline and can drill to the cause in a click, without waiting for another report." },
    stack: ["Power BI","DAX","Excel"]
  },
]

export const workCount = workChapters.length
export const findChapter = (id: string | undefined) => workChapters.find((chapter) => chapter.id === id)
/** The URL of a chapter's sheet. Real, shareable and in the sitemap. */
export const chapterPath = (id: string) => `/work/${id}`
