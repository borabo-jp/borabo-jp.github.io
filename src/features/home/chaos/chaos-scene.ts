import type { ScrollScene } from '@/hooks/use-scroll-scene'
import { ScrollTrigger } from '@/lib/motion/gsap'
import { sceneState } from './chaos-model'

/**
 * Drives the chaos-to-order scene from scroll progress (0 -> 1 across the pinned section). Every state
 * is a pure function of progress (chaos-model.ts), so scrolling back un-builds it. Reduced motion: this
 * scene does not run and the CSS shows the finished pipeline.
 */
export const chaosSceneRunner: ScrollScene = (root, { reduce }) => {
  if (reduce) return
  root.setAttribute('data-live', '')
  const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-cx-stage]'))

  const render = (progress: number) => {
    const s = sceneState(progress, stages.length)
    root.style.setProperty('--mess', String(s.mess))
    stages.forEach((el, i) => {
      el.toggleAttribute('data-shown', i < s.revealed)
      el.toggleAttribute('data-active', s.revealed > 0 && i === s.active)
    })
    root.toggleAttribute('data-done', s.revealed === stages.length)
  }

  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress),
  })
  render(trigger.progress)

  return () => {
    trigger.kill()
    root.removeAttribute('data-live')
    root.removeAttribute('data-done')
    root.style.removeProperty('--mess')
    stages.forEach((el) => {
      el.removeAttribute('data-shown')
      el.removeAttribute('data-active')
    })
  }
}
