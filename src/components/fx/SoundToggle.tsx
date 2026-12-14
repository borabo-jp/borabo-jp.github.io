import { useEffect, useState } from 'react'
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react'
import { playSwoosh, setSoundEnabled, soundEnabled } from '@/lib/sound'
import './fx.css'

/** Opt-in interface sounds: a swoosh on navigation and a soft tick over work tiles. Off until clicked. */
export function SoundToggle() {
  const [on, setOn] = useState(soundEnabled)

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest('a[href], button, [role="button"]')) playSwoosh('swoosh')
    }
    const over = (e: PointerEvent) => {
      if ((e.target as Element | null)?.closest('.wb__tile')) playSwoosh('tick')
    }
    document.addEventListener('click', click, true)
    document.addEventListener('pointerover', over, { passive: true })
    return () => {
      document.removeEventListener('click', click, true)
      document.removeEventListener('pointerover', over)
    }
  }, [])

  const toggle = () => {
    const next = !on
    setSoundEnabled(next)
    setOn(next)
    if (next) playSwoosh('swoosh')
  }
  return (
    <button type="button" className="sfx-toggle" onClick={toggle} aria-pressed={on} aria-label={on ? 'Turn interface sounds off' : 'Turn interface sounds on'}>
      {on ? <SpeakerHigh size={18} weight="bold" aria-hidden /> : <SpeakerSlash size={18} weight="bold" aria-hidden />}
      <span>{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
