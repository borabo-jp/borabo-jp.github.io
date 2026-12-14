import { useEffect, useRef } from 'react'
import './fx.css'

/** A dot and a trailing ring that grows over links and buttons. Fine pointers only; off under reduced motion. */
export function CursorFx() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm || !dot.current || !ring.current) return
    const d = dot.current
    const r = ring.current
    document.documentElement.classList.add('has-cursor-fx')
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!shown) {
        shown = true
        rx = x
        ry = y
        d.style.opacity = r.style.opacity = '1'
      }
      const hot = (e.target as Element | null)?.closest('a, button, [role="button"], summary, .wb__tile')
      r.classList.toggle('is-hot', !!hot)
    }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const out = () => {
      d.style.opacity = r.style.opacity = '0'
      shown = false
    }
    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', out)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor-fx')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', out)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cfx-ring" aria-hidden />
      <div ref={dot} className="cfx-dot" aria-hidden />
    </>
  )
}
