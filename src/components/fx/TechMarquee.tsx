import { techIcons } from '@/content/tech-icons'
import './tech-marquee.css'

/** The tools I work in, in order. Each is drawn with its real brand mark (src/content/tech-icons.ts). */
const TOOLS = ['VS Code', 'ClickUp', 'Notion', 'Amazon', 'Power BI', 'Looker Studio', 'BigQuery', 'GitHub', 'Salesforce', 'SQL Server', 'SharePoint', 'Google Workspace']

function Item({ name }: { name: string }) {
  const icon = techIcons[name]
  return (
    <li className="tm__item">
      {icon ? (
        <svg
          className={icon.tint === 'ink' ? 'tm__logo tm__logo--ink' : 'tm__logo'}
          viewBox={`0 0 ${icon.w} ${icon.h}`}
          aria-hidden="true"
          focusable="false"
          style={icon.tint && icon.tint !== 'ink' ? { color: icon.tint } : undefined}
          dangerouslySetInnerHTML={{ __html: icon.body }}
        />
      ) : null}
      <span>{name}</span>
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
          {TOOLS.map((t) => <Item key={t} name={t} />)}
        </ul>
        <ul className="tm__track" aria-hidden="true">
          {TOOLS.map((t) => <Item key={t} name={t} />)}
        </ul>
      </div>
    </section>
  )
}
