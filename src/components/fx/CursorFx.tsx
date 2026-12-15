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
      const el = e.target as Element | null
      const tile = el?.closest('.wb__tile')
      const hot = tile ?? el?.closest('a, button, [role="button"], summary')
      r.classList.toggle('is-hot', !!hot && !tile)
      r.classList.toggle('is-tile', !!tile)
      d.classList.toggle('is-hidden', !!tile)
    }
    const down = () => r.classList.add('is-down')
    const up = () => r.classList.remove('is-down')
    const out = () => {
      d.style.opacity = r.style.opacity = '0'
      shown = false
    }
    let last = performance.now()
    const tick = (now: number) => {
      const k = 1 - Math.pow(0.0005, Math.min(0.05, (now - last) / 1000)) // frame-rate independent follow
      last = now
      rx += (x - rx) * k
      ry += (y - ry) * k
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    // A modal <dialog> lives in the browser's top layer, above any z-index. Show the cursor as manual
    // popovers (also top layer) and raise them again whenever a dialog opens, so it stays visible on top.
    const layers = [r, d]
    const raise = () => {
      for (const el of layers) {
        try {
          el.hidePopover()
          el.showPopover()
        } catch {
          /* popover API unavailable: the z-index fallback applies */
        }
      }
    }
    raise()
    const watch = new MutationObserver(raise)
    watch.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', out)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      watch.disconnect()
      document.documentElement.classList.remove('has-cursor-fx')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', out)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cfx-ring" popover="manual" aria-hidden>
        <span className="cfx-label">View</span>
      </div>
      <div ref={dot} className="cfx-dot" popover="manual" aria-hidden />
    </>
  )
}
