import { techIcons } from '@/content/tech-icons'
import './tech-marquee.css'

/** Tools I work in, in the order they appear. `mark` is the lettered tile used where no brand mark ships. */
const TOOLS: { name: string; mark?: string; color?: string }[] = [
  { name: 'VS Code', mark: '</>', color: '#2f8be6' },
  { name: 'ClickUp' },
  { name: 'Notion' },
  { name: 'Amazon', mark: 'a', color: '#f59e0b' },
  { name: 'Power BI', mark: 'BI', color: '#e8b400' },
  { name: 'Looker Studio' },
  { name: 'BigQuery' },
  { name: 'GitHub' },
  { name: 'Salesforce', mark: 'SF', color: '#1798c1' },
  { name: 'SQL Server', mark: 'SQL', color: '#cc2927' },
  { name: 'SharePoint', mark: 'SP', color: '#2e9aa6' },
  { name: 'Google Workspace' },
]

function Item({ tool }: { tool: (typeof TOOLS)[number] }) {
  const icon = techIcons[tool.name]
  const color = icon ? `#${icon.hex}` : tool.color
  return (
    <li className="tm__item" style={{ ['--brand' as string]: color }}>
      {icon ? (
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
          <path d={icon.path} fill="currentColor" />
        </svg>
      ) : (
        <span className="tm__mark" aria-hidden="true">{tool.mark}</span>
      )}
      <span>{tool.name}</span>
    </li>
  )
}

/** An endlessly scrolling strip of the tools I use. Pauses on hover; still under reduced motion. */
export function TechMarquee() {
  return (
    <section className="tm" aria-label="Tools I work in">
      <p className="tm__label">Tools I work in</p>
      <div className="tm__viewport">
        <ul className="tm__track">
          {TOOLS.map((t) => <Item key={t.name} tool={t} />)}
        </ul>
        <ul className="tm__track" aria-hidden="true">
          {TOOLS.map((t) => <Item key={t.name} tool={t} />)}
        </ul>
      </div>
    </section>
  )
}
