import type { Service } from './schema'
import { tools } from './tools'

export const servicesPage = {
  eyebrow: 'Capabilities',
  title: 'What I build, in one line each.',
  lede: 'Internal tools, data pipelines, reporting, automation and the documentation that lets a team run them.',
}

/** The Home Capabilities section: a stack of cards dealt onto a pile as the page scrolls. */
export const servicesSection = {
  eyebrow: servicesPage.eyebrow,
  titleThin: 'Pick one',
  titleBold: 'or stack a few.',
  explore: 'See an example',
  /** The case study each card opens, by service id. */
  work: {"internal-tools": "campaign-launcher", "data-pipelines": "looker-dashboard-demo", "reporting": "kpi-dashboards", "automation": "bid-optimisation-autorun", "modernisation": "campaign-launcher", "enablement": "macro-report-automation"} as Record<string, string>,
}

export const services: Service[] = [
  {
    id: "ai-workflows",
    title: "AI workflows and agents",
    summary: "Claude-powered workflows that take routine work off the team.",
    outcome: "Repeatable AI work",
    bullets: ["Reusable skills and agents for recurring tasks", "MCP servers and API integrations to reach real data", "Documented so the team can run and extend them"],
    tools: [tools.claude, tools.mcp, tools.restApis, tools.python],
  },
  {
    id: "internal-tools",
    title: "Internal tools",
    summary: "Desktop and web apps that replace fragile spreadsheet workflows.",
    outcome: "Fewer manual steps",
    bullets: ["Replace Excel/VBA workbooks with tested apps", "Built for the team that runs them", "Shipped as a single file or web app"],
    tools: [tools.typescript, tools.react, tools.electron, tools.python],
  },
  {
    id: "data-pipelines",
    title: "Data pipelines and warehousing",
    summary: "Scattered exports become one trusted, queryable home.",
    outcome: "One source of truth",
    bullets: ["Scheduled loads from shared drives and APIs", "Validated, typed and unit-tested transforms", "BigQuery tables and views"],
    tools: [tools.bigquery, tools.python, tools.sql, tools.cloudRun],
  },
  {
    id: "reporting",
    title: "Reporting and dashboards",
    summary: "Live views that replace weekly copy-paste.",
    outcome: "Always-current numbers",
    bullets: ["Apps Script, Looker Studio and Power BI", "Built on the warehouse, not on exports", "KPIs account teams actually use"],
    tools: [tools.appsScript, tools.looker, tools.powerBi, tools.sheets],
  },
  {
    id: "automation",
    title: "Workflow automation and alerts",
    summary: "Scheduled jobs and alerts that run without anyone remembering to click.",
    outcome: "Runs on its own",
    bullets: ["Weekly cycles run on a schedule", "Alerts go to the right team", "Failures are caught and reported"],
    tools: [tools.powershell, tools.vba, tools.python, tools.appsScript],
  },
  {
    id: "modernisation",
    title: "Spreadsheet and macro modernisation",
    summary: "Legacy Excel and VBA reimplemented as maintainable, tested code.",
    outcome: "Safe to change",
    bullets: ["Behaviour preserved and proven by tests", "Source files never mutated", "No more fear of the one macro"],
    tools: [tools.vba, tools.excel, tools.access, tools.typescript],
  },
  {
    id: "enablement",
    title: "Team enablement and documentation",
    summary: "Tools only help if a team can run them.",
    outcome: "Someone else can run it",
    bullets: ["SOPs and training for new team members", "Documented, tested hand-over", "Onboarding and mentoring"],
    tools: [tools.sheets, tools.excel, tools.appsScript],
  },
]
