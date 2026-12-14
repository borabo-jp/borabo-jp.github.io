/** Tiny synthesized UI sounds (Web Audio, no files). Off by default; the visitor opts in. */
const KEY = 'sound-on'
let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null
let last = 0

export const soundEnabled = () => localStorage.getItem(KEY) === '1'
export const setSoundEnabled = (on: boolean) => localStorage.setItem(KEY, on ? '1' : '0')

function audio(): AudioContext | null {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** A short filtered-noise sweep. `kind` picks length and pitch: swoosh (navigation) or tick (hover). */
export function playSwoosh(kind: 'swoosh' | 'tick' = 'swoosh') {
  if (!soundEnabled()) return
  const now = performance.now()
  if (now - last < (kind === 'tick' ? 90 : 160)) return
  last = now
  const c = audio()
  if (!c) return
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate * 0.6, c.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const t = c.currentTime
  const len = kind === 'tick' ? 0.12 : 0.38
  const src = c.createBufferSource()
  src.buffer = noise
  const filter = c.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = kind === 'tick' ? 4 : 1.4
  filter.frequency.setValueAtTime(kind === 'tick' ? 2600 : 380, t)
  filter.frequency.exponentialRampToValueAtTime(kind === 'tick' ? 3800 : 3600, t + len)
  const gain = c.createGain()
  const peak = kind === 'tick' ? 0.035 : 0.09
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(peak, t + len * 0.35)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
  src.connect(filter).connect(gain).connect(c.destination)
  src.start(t, Math.random() * 0.2, len + 0.05)
}
