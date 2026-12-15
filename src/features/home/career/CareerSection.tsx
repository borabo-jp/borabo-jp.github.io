import { useEffect, useRef } from 'react'
import { career, type CareerEntry } from '@/content/career'
import './career.css'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parse(label: string) {
  if (label === 'Present') return new Date()
  const [m, y] = label.split(' ')
  return new Date(Number(y), MONTHS.indexOf(m ?? 'Jan'), 1)
}

function span(entries: CareerEntry[]) {
  const first = entries[entries.length - 1]!
  const last = entries[0]!
  const months = Math.max(1, Math.round((parse(last.end).getTime() - parse(first.start).getTime()) / 2.63e9))
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo` : ''].filter(Boolean).join(' ')
}

/** Roles grouped by employer, newest first, so a promotion path reads as one story. */
function groups() {
  const out: { company: string; entries: CareerEntry[] }[] = []
  for (const e of career.entries) {
    const g = out[out.length - 1]
    if (g && g.company === e.company) g.entries.push(e)
    else out.push({ company: e.company, entries: [e] })
  }
  return out
}

/** The BPO career timeline: eight years of workforce and operational reporting, newest first. */
export function CareerSection() {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = list.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height))
      el.style.setProperty('--cr-progress', String(p))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    const io = new IntersectionObserver(
      (items) => items.forEach((i) => i.isIntersecting && i.target.classList.add('is-in')),
      { threshold: 0.2 },
    )
    el.querySelectorAll('.cr__group').forEach((n) => io.observe(n))
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      io.disconnect()
    }
  }, [])

  return (
    <section id="career" className="cr" aria-labelledby="cr-title">
      <header>
        <p className="wk-eyebrow">{career.eyebrow}</p>
        <h2 id="cr-title" className="wk-title">
          <span className="wk-title__bold">{career.title}</span>
        </h2>
        <p className="cr__lede">{career.lede}</p>
      </header>
      <ol className="cr__list" ref={list}>
        {groups().map((g) => (
          <li key={g.company} className="cr__group">
            <div className="cr__head">
              <h3 className="cr__company">{g.company}</h3>
              <p className="cr__span">
                {g.entries[g.entries.length - 1]!.start} – {g.entries[0]!.end} · {span(g.entries)}
              </p>
            </div>
            <ol className="cr__roles">
              {g.entries.map((e) => (
                <li key={`${e.role}-${e.start}`} className="cr__role-item">
                  <p className="cr__when">
                    {e.start} – {e.end}
                  </p>
                  <div>
                    <h4 className="cr__role">
                      {e.role}
                      {e.department ? <span className="cr__dept">{e.department}</span> : null}
                    </h4>
                    <p className="cr__summary">{e.summary}</p>
                    {e.tags ? (
                      <ul className="cr__tags" aria-label="Tools and themes">
                        {e.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  )
}
