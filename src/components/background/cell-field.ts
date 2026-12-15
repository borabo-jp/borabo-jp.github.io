/**
 * Soft aurora background: blue, violet and teal light drifting slowly behind the page. The cursor pulls
 * one glow along, and the lights settle toward calm bands as the visitor scrolls. Plain 2D canvas,
 * transparent so the page's own --bg shows through. Loaded with a dynamic import, after first paint.
 */

export type FlowColors = { accent: string; deep: string }
export type FlowSettings = { strength: number; speed: number; calm: boolean }

type Rgb = [number, number, number]

function rgb(color: string, fallback: Rgb): Rgb {
  const hex = color.trim().replace('#', '')
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    const v = parseInt(hex, 16)
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
  }
  return fallback
}

export function createCellField(canvas: HTMLCanvasElement, initialColors: FlowColors, settings: FlowSettings) {
  const ctx = canvas.getContext('2d')
  let w = 0
  let h = 0
  let order = 0.12
  let centerX = 0
  let pointer: { x: number; y: number } | null = null
  let dark = true
  let accent: Rgb = [45, 120, 194]
  let deep: Rgb = [30, 90, 160]
  let dpr = 1
  let followX = 0
  let followY = 0
  // The aurora is soft by nature: draw it at a quarter of the size and scale it up (about 16x fewer pixels).
  const aurora = document.createElement('canvas')
  const auroraCtx = aurora.getContext('2d')
  const AURORA_SCALE = 0.25

  const readTheme = (colors: FlowColors) => {
    dark = document.documentElement.dataset.theme !== 'light'
    accent = rgb(colors.accent, [45, 120, 194])
    deep = rgb(colors.deep, [30, 90, 160])
  }
  readTheme(initialColors)

  const blobs: { c: () => Rgb; r: number; fx: number; fy: number; px: number; py: number }[] = [
    { c: () => accent, r: 0.46, fx: 0.11, fy: 0.13, px: 0, py: 1.1 },
    { c: () => [90, 70, 200], r: 0.4, fx: 0.09, fy: 0.15, px: 2, py: 0.2 },
    { c: () => [30, 170, 190], r: 0.36, fx: 0.13, fy: 0.08, px: 4.1, py: 2.4 },
    { c: () => deep, r: 0.42, fx: 0.07, fy: 0.12, px: 1.2, py: 3.3 },
    { c: () => [120, 80, 190], r: 0.3, fx: 0.15, fy: 0.1, px: 5.2, py: 4.1 },
  ]

  const drawAurora = (context: CanvasRenderingContext2D, t: number) => {
    const mess = 0.6 + 0.4 * (1 - order) // keeps drifting visibly all the way down the page
    const size = Math.max(w, h)
    if (pointer) {
      followX += (pointer.x - followX) * 0.04
      followY += (pointer.y - followY) * 0.04
    }
    const wash = context.createLinearGradient(0, 0, w, h)
    const [ar, ag, ab] = accent
    wash.addColorStop(0, `rgba(${ar},${ag},${ab},${dark ? 0.12 : 0.2})`)
    wash.addColorStop(0.5, `rgba(120,80,200,${dark ? 0.1 : 0.16})`)
    wash.addColorStop(1, `rgba(30,170,190,${dark ? 0.12 : 0.2})`)
    context.fillStyle = wash
    context.fillRect(0, 0, w, h)
    const base = (dark ? 0.42 : 0.62) * settings.strength + 0.04 * order
    blobs.forEach((b, i) => {
      const bandX = w * (0.2 + 0.15 * i)
      const bandY = h * (0.2 + 0.15 * i)
      let x = w * (0.5 + 0.45 * mess * Math.sin(t * b.fx + b.px) + 0.12 * Math.sin(t * b.fx * 0.5 + i)) + (bandX - w * 0.5) * order * 0.6
      let y = h * (0.5 + 0.4 * mess * Math.cos(t * b.fy + b.py) + 0.1 * Math.cos(t * b.fy * 0.7 + i)) + (bandY - h * 0.5) * order * 0.5
      if (i === 0 && pointer) {
        x = followX
        y = followY
      }
      const radius = size * b.r * (0.8 + 0.2 * Math.sin(t * 0.3 + i))
      const col = b.c().join(',')
      const g = context.createRadialGradient(x, y, 0, x, y, radius)
      g.addColorStop(0, `rgba(${col},${base})`)
      g.addColorStop(0.5, `rgba(${col},${base * 0.35})`)
      g.addColorStop(1, `rgba(${col},0)`)
      context.fillStyle = g
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    })
    // Keep the middle calm so the text always reads.
    const cx = centerX || w / 2
    const v = context.createRadialGradient(cx, h / 2, 0, cx, h / 2, size * 0.5)
    const bg = dark ? '10,10,10' : '250,250,250'
    v.addColorStop(0, `rgba(${bg},${dark ? 0.4 : 0.18})`)
    v.addColorStop(1, `rgba(${bg},0)`)
    context.fillStyle = v
    context.fillRect(0, 0, w, h)
  }

  return {
    resize(width: number, height: number) {
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = width
      h = height
      aurora.width = Math.max(1, Math.round(w * AURORA_SCALE))
      aurora.height = Math.max(1, Math.round(h * AURORA_SCALE))
      auroraCtx?.setTransform(AURORA_SCALE, 0, 0, AURORA_SCALE, 0, 0)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      followX = w / 2
      followY = h / 2
    },
    setCenter(px: number) {
      centerX = px
    },
    setOrder(value: number) {
      order = Math.max(0, Math.min(1, value))
    },
    setPointer(x: number | null, y?: number) {
      pointer = x === null ? null : { x, y: y ?? 0 }
    },
    setColors(next: FlowColors) {
      readTheme(next)
    },
    render(t: number) {
      if (!ctx || !w) return
      ctx.clearRect(0, 0, w, h)
      if (auroraCtx) {
        auroraCtx.clearRect(0, 0, w, h)
        drawAurora(auroraCtx, t)
        ctx.drawImage(aurora, 0, 0, w, h)
      }
    },
    dispose() {
      ctx?.clearRect(0, 0, w, h)
    },
  }
}

export type SignalFlow = ReturnType<typeof createCellField>
