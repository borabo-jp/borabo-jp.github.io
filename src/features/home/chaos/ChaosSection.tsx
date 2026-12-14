import { useRef } from 'react'
import { chaosScene } from '@/content/chaos'
import { useScrollScene } from '@/hooks/use-scroll-scene'
import { chaosSceneRunner } from './chaos-scene'
import './chaos.css'

const pad2 = (n: number) => String(n).padStart(2, '0')

/**
 * Chaos to order: the page holds (CSS sticky) while a wall of messy spreadsheet cells resolves into a
 * five-stage pipeline, source, validate, warehouse, report, team. Without the scene (reduced motion,
 * no JS) every stage is simply shown and the mess is hidden.
 */
export function ChaosSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useScrollScene(sectionRef, chaosSceneRunner)
  const s = chaosScene
  return (
    <section ref={sectionRef} id="chaos" className="cx" aria-labelledby="cx-title">
      <div className="cx__pin">
        <header className="cx__head">
          <p className="wk-eyebrow">{s.eyebrow}</p>
          <h2 id="cx-title" className="wk-title">
            <span className="wk-title__bold">{s.title}</span>
          </h2>
        </header>

        <div className="cx__stage-area">
          <ul className="cx__mess" aria-hidden>
            {s.mess.map((cell, i) => (
              <li key={`${cell}-${i}`}>{cell}</li>
            ))}
          </ul>
          <ol className="cx__flow">
            {s.stages.map((st, i) => (
              <li key={st.id} className="cx__node" data-cx-stage>
                <span className="cx__idx" aria-hidden>
                  {pad2(i + 1)}
                </span>
                <h3 className="cx__name">{st.name}</h3>
                <p className="cx__line">{st.line}</p>
                <p className="cx__proof">{st.proof}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="cx__closing">{s.closing}</p>
      </div>
    </section>
  )
}
