import { BufferAttribute, BufferGeometry, OrthographicCamera, Points, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer } from 'three'

/**
 * "Cell field" background: a grid of tiny spreadsheet cells. At the top of the page they drift loose
 * and scattered; as the visitor scrolls they settle into a clean grid (chaos to order, the story of
 * the site). The cursor pushes nearby cells aside and they spring back. Transparent canvas, so the
 * page's own --bg shows through. Loaded with a dynamic import, after first paint.
 */

export type FlowColors = { accent: string; deep: string }
export type FlowSettings = { strength: number; speed: number; calm: boolean }

const COLS = 64
const ROWS = 36
const HALF_H = 4.5

function hexToVec3(hex: string): Vector3 {
  const value = parseInt(hex.trim().replace('#', ''), 16)
  return new Vector3(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255)
}

const vertexShader = /* glsl */ `
  attribute vec3 aSeed;
  uniform float uTime;
  uniform float uOrder;      // 0 scattered .. 1 perfect grid
  uniform vec2 uPointer;     // scene units
  uniform float uPointerOn;
  uniform float uSize;
  uniform vec2 uCenter;
  uniform vec2 uView;
  varying float vGlow;
  varying float vFade;
  varying float vBand;
  void main() {
    vec3 p = position;
    float mess = 1.0 - uOrder;
    vec2 drift = vec2(sin(uTime * 0.35 + aSeed.x * 6.28), cos(uTime * 0.3 + aSeed.y * 6.28));
    p.xy += (aSeed.xy - 0.5) * 7.0 * mess + drift * 0.55 * mess;
    // ambient wave: keeps the ordered grid visibly alive at every scroll depth
    p.y += sin(p.x * 0.7 + uTime * 0.9) * 0.16 + cos(p.y * 0.9 + uTime * 0.7) * 0.1;
    p.x += sin(p.y * 0.5 - uTime * 0.6) * 0.09;
    // a diagonal "sorting" sweep that lights the cells it passes
    float ph = fract(p.x * 0.035 + p.y * 0.05 - uTime * 0.06);
    vBand = pow(1.0 - abs(ph * 2.0 - 1.0), 5.0);
    // cursor push
    vec2 d = p.xy - uPointer;
    float r = length(d);
    float push = uPointerOn * smoothstep(2.2, 0.0, r);
    p.xy += normalize(d + 0.0001) * push * 0.9;
    vGlow = push;
    // calm zone behind the content column
    vec2 uv = (p.xy / uView) * 0.5 + 0.5;
    float dist = length((uv - uCenter) * vec2(1.0, 1.25));
    vFade = mix(0.22, 1.0, smoothstep(0.12, 0.55, dist)) * (0.45 + 0.55 * aSeed.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (1.0 + push * 1.8 + vBand * 0.5);
  }
`
const fragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uDeep;
  uniform float uStrength;
  varying float vGlow;
  varying float vFade;
  varying float vBand;
  void main() {
    vec3 col = mix(uAccent, uDeep, vGlow * 0.6);
    gl_FragColor = vec4(col, min(1.0, 0.55 + 0.45 * vGlow + 0.5 * vBand) * vFade * uStrength);
  }
`

export function createCellField(canvas: HTMLCanvasElement, colors: FlowColors, settings: FlowSettings) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  const scene = new Scene()
  const camera = new OrthographicCamera(-8, 8, HALF_H, -HALF_H, -10, 10)

  const count = COLS * ROWS
  const positions = new Float32Array(count * 3)
  const seeds = new Float32Array(count * 3)
  let s = 11
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < count; i++) {
    const c = i % COLS
    const r = Math.floor(i / COLS)
    positions[i * 3] = (c / (COLS - 1) - 0.5) * 19
    positions[i * 3 + 1] = (r / (ROWS - 1) - 0.5) * 10.6
    seeds.set([rnd(), rnd(), rnd()], i * 3)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 3))

  const uniforms = {
    uTime: { value: 0 },
    uOrder: { value: 0.1 },
    uPointer: { value: new Vector2(99, 99) },
    uPointerOn: { value: 0 },
    uSize: { value: 4 },
    uCenter: { value: new Vector2(0.5, 0.5) },
    uView: { value: new Vector2(9.5, HALF_H) },
    uStrength: { value: settings.strength },
    uAccent: { value: hexToVec3(colors.accent) },
    uDeep: { value: hexToVec3(colors.deep) },
  }
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false })
  scene.add(new Points(geometry, material))

  let width = 1
  let height = 1
  return {
    resize(w: number, h: number) {
      width = w
      height = h
      const dpr = Math.min(window.devicePixelRatio, 1.5)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
      const halfWidth = Math.max(HALF_H * (w / h), 5)
      const halfHeight = halfWidth / (w / h)
      camera.left = -halfWidth
      camera.right = halfWidth
      camera.top = halfHeight
      camera.bottom = -halfHeight
      camera.updateProjectionMatrix()
      uniforms.uView.value.set(halfWidth, halfHeight)
      uniforms.uSize.value = Math.max(3, Math.min(6, w / 300)) * dpr
    },
    setCenter(xPx: number) {
      uniforms.uCenter.value.set(xPx / width, 0.5)
    },
    /** 0 scattered .. 1 grid. */
    setOrder(v: number) {
      uniforms.uOrder.value = v
    },
    /** Pointer in CSS px; null when it leaves. */
    setPointer(xPx: number | null, yPx = 0) {
      if (xPx === null) {
        uniforms.uPointerOn.value = 0
        return
      }
      uniforms.uPointerOn.value = 1
      const hw = camera.right
      const hh = camera.top
      uniforms.uPointer.value.set((xPx / width - 0.5) * 2 * hw, -(yPx / height - 0.5) * 2 * hh)
    },
    setColors(next: FlowColors) {
      uniforms.uAccent.value.copy(hexToVec3(next.accent))
      uniforms.uDeep.value.copy(hexToVec3(next.deep))
    },
    render(seconds: number) {
      uniforms.uTime.value = seconds * settings.speed
      renderer.render(scene, camera)
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}

export type SignalFlow = ReturnType<typeof createCellField>
