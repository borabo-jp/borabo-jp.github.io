import type { Image, ToolMark } from './schema'
import { site } from './site'
import { tools } from './tools'

/**
 * The Home About section: the desk illustration stands on a hairline floor with the lead over its
 * space; roles with tool logos as raised keys, credentials below.
 */
export const aboutSection = {
  eyebrow: 'About',
  titleThin: "Hi, I'm",
  titleBold: `${site.name}.`,
  lede: 'I turn messy data work into tested, scheduled systems that a team can run.',
  lead: 'Eight years inside BPO operations, building and automating the reports a contact center runs on.',
  leadQuiet: 'Now I build the internal apps, BigQuery pipelines and dashboards that replace them, and lead the work.',
  note: 'I lead the data and automation function at AMS Management and train the people who run what I build.',
  picture: {
    src: '/images/profile/desk.webp',
    srcSet: '/images/profile/800/desk.webp 800w, /images/profile/desk.webp 1200w',
    alt: `Illustration of ${site.name} at a desk, working at a monitor with a coffee beside them`,
    width: 1200,
    height: 889,
  } satisfies Image,
}

export const capabilities: { title: string; tools: ToolMark[] }[] = [
  { title: 'Data and warehousing', tools: [tools.bigquery, tools.sql, tools.python, tools.cloudRun] },
  { title: 'Internal apps', tools: [tools.typescript, tools.react, tools.electron] },
  { title: 'Automation', tools: [tools.appsScript, tools.vba, tools.powershell] },
  { title: 'Reporting and BI', tools: [tools.looker, tools.powerBi, tools.excel, tools.sheets] },
]

export type AboutCredential = {
  id: 'role' | 'place' | 'hours'
  title: string
  detail: string
  image?: Image
  /** A dark-theme version of the mark, when the light one would vanish on a dark ground (or the reverse). */
  imageDark?: Image
  href?: string
}

export const credentials: AboutCredential[] = [
  { id: 'role', title: 'Data & Automations Lead', detail: 'AMS Management · Feb 2026 to now' },
  { id: 'place', title: `Based ${site.timePlace}`, detail: 'Philippine time (GMT+8)' },
  { id: 'hours', title: 'Flexible hours', detail: 'Mostly nights, to match US business hours' },
]
