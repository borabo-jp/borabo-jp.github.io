/**
 * "Living spreadsheet over a soft aurora" background. Soft blue, violet and teal light drifts behind a
 * faint sheet grid whose cells carry values. At the top of the page the sheet is a mess (wobbling lines,
 * tilted, misaligned cells, #REF! errors); as the visitor scrolls it snaps into clean aligned columns and
 * the errors read OK while the lights settle into calm bands. The cursor selects a cell, like a
 * spreadsheet, and pushes nearby values aside. Plain 2D canvas, transparent, so the page's own --bg
 * shows through. Loaded with a dynamic import, after first paint.
 */

export type FlowColors = { accent: string; deep: string }
export type FlowSettings = { strength: number; speed: number; calm: boolean }

const VALUES = ['1,204', '38', '0.0%', '$4,310', '12.5%', '#REF!', 'N/A', '=SUM(', '46/46', '801', '128', 'OK', '0', '9,640', '#N/A', '41 min']

type Cell = { i: number; j: number; a: number; b: number; c: number }
type Rgb = [number, number, number]

/** Seeded so the cells are the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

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
  let cellW = 96
  let cellH = 30
  let cols = 0
  let rows = 0
  let cells: Cell[] = []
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

  const buildCells = () => {
    const r = rng(7)
    cols = Math.ceil(w / cellW) + 2
    rows = Math.ceil(h / cellH) + 2
    cells = []
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        if (r() < 0.26) cells.push({ i, j, a: r(), b: r(), c: r() })
      }
    }
  }

  const drawAurora = (context: CanvasRenderingContext2D, t: number) => {
    const mess = 1 - order
    const size = Math.max(w, h)
    if (pointer) {
      followX += (pointer.x - followX) * 0.04
      followY += (pointer.y - followY) * 0.04
    }
    const base = (dark ? 0.34 : 0.22) * settings.strength + 0.06 * order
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
    v.addColorStop(0, `rgba(${bg},${dark ? 0.4 : 0.5})`)
    v.addColorStop(1, `rgba(${bg},0)`)
    context.fillStyle = v
    context.fillRect(0, 0, w, h)
  }

  const drawSheet = (context: CanvasRenderingContext2D, t: number) => {
    const mess = 1 - order
    const lineRgb = dark ? '150,185,235' : '40,70,120'
    const textRgb = dark ? '200,215,235' : '35,55,90'
    const acc = accent.join(',')
    context.lineWidth = 1
    context.strokeStyle = `rgba(${lineRgb},${dark ? 0.1 : 0.12})`
    context.beginPath()
    for (let j = 0; j <= rows; j++) {
      const y0 = j * cellH
      for (let x = 0; x <= w + 32; x += 32) {
        const y = y0 + mess * 7 * Math.sin(x * 0.012 + t * 0.8 + j * 1.3) + Math.sin(x * 0.004 + t * 0.4 + j) * 1.2
        if (x === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
    }
    for (let i = 0; i <= cols; i++) {
      const x0 = i * cellW
      for (let y = 0; y <= h + 32; y += 32) {
        const x = x0 + mess * 9 * Math.sin(y * 0.014 + t * 0.7 + i * 1.7) + Math.sin(y * 0.005 + t * 0.5 + i) * 1.2
        if (y === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
    }
    context.stroke()

    // The cursor selects a cell, like a spreadsheet.
    if (pointer) {
      const si = Math.floor(pointer.x / cellW)
      const sj = Math.floor(pointer.y / cellH)
      context.fillStyle = `rgba(${acc},0.07)`
      context.fillRect(0, sj * cellH, w, cellH)
      context.fillRect(si * cellW, 0, cellW, h)
      context.fillStyle = `rgba(${acc},0.2)`
      context.fillRect(si * cellW, sj * cellH, cellW, cellH)
      context.strokeStyle = `rgb(${acc})`
      context.lineWidth = 2
      context.strokeRect(si * cellW + 1, sj * cellH + 1, cellW - 2, cellH - 2)
      context.fillStyle = `rgb(${acc})`
      context.fillRect((si + 1) * cellW - 5, (sj + 1) * cellH - 5, 7, 7)
    }

    // The sorting sweep: a diagonal band that lights the cells it passes.
    const phase = ((t * 0.07) % 1.3) - 0.15
    context.font = '600 12px ui-monospace, "IBM Plex Mono", Menlo, monospace'
    context.textBaseline = 'middle'
    context.textAlign = 'right'
    const cx = centerX || w / 2
    for (const c of cells) {
      const k = Math.floor(t / (4 + c.a * 5) + c.b * 10)
      let value = VALUES[(k * 7 + c.i * 3 + c.j) % VALUES.length] ?? '0'
      const bad = value[0] === '#'
      const ox = mess * (c.a - 0.5) * cellW * 1.6 + mess * Math.sin(t * 0.6 + c.b * 6) * 6
      const oy = mess * (c.b - 0.5) * cellH * 2.2 + mess * Math.cos(t * 0.5 + c.c * 6) * 5
      let x = (c.i + 1) * cellW - 10 + ox
      let y = c.j * cellH + cellH / 2 + oy
      const dx = x - (pointer?.x ?? -999)
      const dy = y - (pointer?.y ?? -999)
      const d = Math.hypot(dx, dy)
      if (pointer && d < 120) {
        const near = 1 - d / 120
        x += (dx / (d + 1)) * 26 * near
        y += (dy / (d + 1)) * 16 * near
      }
      const pos = (c.i * cellW + c.j * cellH * 1.6) / (w + h * 1.6)
      const band = Math.max(0, 1 - Math.abs(pos - phase) * 9)
      // Cells fade behind the content column so the headline and copy stay readable.
      const ex = (x - cx) / Math.max(360, w * 0.4)
      const ey = (y - h / 2) / (h * 0.5)
      const calm = settings.calm ? 0.16 + 0.84 * Math.min(1, Math.hypot(ex, ey * 1.2)) : 1
      let alpha = calm * (0.3 + 0.5 * band) + (pointer && d < 140 ? 0.3 * (1 - d / 140) : 0)
      alpha = Math.min(1, dark ? alpha : alpha * 0.8)
      const ang = mess * (c.c - 0.5) * 0.5
      const cs = Math.cos(ang) * dpr
      const sn = Math.sin(ang) * dpr
      context.setTransform(cs, sn, -sn, cs, x * dpr, y * dpr)
      if (bad && order > 0.7 && band > 0.3) value = 'OK'
      context.fillStyle = bad
        ? `rgba(${dark ? '232,140,80' : '190,90,30'},${Math.min(1, alpha + 0.1 * mess)})`
        : band > 0.2
          ? `rgba(${acc},${alpha})`
          : `rgba(${textRgb},${alpha})`
      context.fillText(value, 0, 0)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (band > 0.35) {
        context.fillStyle = `rgba(${acc},${0.1 * band * calm})`
        context.fillRect(c.i * cellW, c.j * cellH, cellW, cellH)
      }
    }
  }

  return {
    resize(width: number, height: number) {
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = width
      h = height
      cellW = w < 700 ? 74 : 96
      cellH = w < 700 ? 26 : 30
      aurora.width = Math.max(1, Math.round(w * AURORA_SCALE))
      aurora.height = Math.max(1, Math.round(h * AURORA_SCALE))
      auroraCtx?.setTransform(AURORA_SCALE, 0, 0, AURORA_SCALE, 0, 0)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      followX = w / 2
      followY = h / 2
      buildCells()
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
      drawSheet(ctx, t)
    },
    dispose() {
      ctx?.clearRect(0, 0, w, h)
    },
  }
}

export type SignalFlow = ReturnType<typeof createCellField>
