import { career } from '@/content/career'
import './career.css'

/** The BPO career timeline: eight years of workforce and operational reporting, newest first. */
export function CareerSection() {
  return (
    <section id="career" className="cr" aria-labelledby="cr-title">
      <header>
        <p className="wk-eyebrow">{career.eyebrow}</p>
        <h2 id="cr-title" className="wk-title">
          <span className="wk-title__bold">{career.title}</span>
        </h2>
        <p className="cr__lede">{career.lede}</p>
      </header>
      <ol className="cr__list">
        {career.entries.map((e) => (
          <li key={`${e.company}-${e.start}`} className="cr__entry">
            <p className="cr__when">
              {e.start} – {e.end}
            </p>
            <div>
              <h3 className="cr__role">
                {e.role}
                {e.department ? <span className="cr__dept">{e.department}</span> : null}
              </h3>
              <p className="cr__company">{e.company}</p>
              <p className="cr__summary">{e.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
