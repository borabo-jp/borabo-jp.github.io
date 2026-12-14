// E2E check for the Home chaos-to-order scene (scroll-built pipeline).
// Usage: BASE=http://localhost:5190 node scripts/check-chaos.mjs   (screens -> scripts/out/chaos/)
import { chromium } from 'playwright'
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE = process.env.BASE ?? 'http://localhost:5190'
const OUT = fileURLToPath(new URL('./out/chaos/', import.meta.url))
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const failures = []
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
  if (!ok) failures.push(message)
}

/** Scroll so the pinned section is at progress p (0 = section top at the screen top). */
const goTo = async (page, p) => {
  await page.evaluate((p) => {
    const el = document.getElementById('chaos')
    const top = el.getBoundingClientRect().top + scrollY
    const y = top + p * (el.offsetHeight - innerHeight)
    window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)
  }, p)
  await page.waitForTimeout(700)
}
const read = (page) =>
  page.evaluate(() => {
    const root = document.getElementById('chaos')
    const vis = (el) => parseFloat(getComputedStyle(el).opacity) > 0.9
    const stages = [...root.querySelectorAll('[data-cx-stage]')]
    return {
      live: root.hasAttribute('data-live'),
      mess: parseFloat(getComputedStyle(root.querySelector('.cx__mess')).opacity),
      shown: stages.filter((s) => s.hasAttribute('data-shown')).length,
      visibleStages: stages.filter(vis).length,
      closingVisible: vis(root.querySelector('.cx__closing')),
      total: stages.length,
      scrollWidth: document.documentElement.scrollWidth,
    }
  })

const browser = await chromium.launch()
try {
  // Desktop, scene running, both themes.
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.addInitScript((t) => localStorage.setItem('pv2-theme', t), theme)
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#chaos')
    await goTo(page, 0)
    let s = await read(page)
    if (theme === 'light') {
      check(s.live, 'scene is live (data-live) without reduced motion')
      check(s.mess > 0.9, `at p=0 the mess is visible (opacity ${s.mess})`)
      check(s.shown === 0, `at p=0 no stage is revealed (${s.shown})`)
      check(!s.closingVisible, 'at p=0 the closing line is hidden')
    }
    await page.screenshot({ path: `${OUT}${theme}-p0.png` })
    await goTo(page, 0.55)
    await page.screenshot({ path: `${OUT}${theme}-p55.png` })
    if (theme === 'light') {
      s = await read(page)
      check(s.shown > 0 && s.shown < s.total, `mid-scroll reveals some stages (${s.shown}/${s.total})`)
      check(s.mess < 0.05, `by p=0.55 the mess has gone (opacity ${s.mess})`)
    }
    await goTo(page, 1)
    s = await read(page)
    if (theme === 'light') {
      check(s.shown === s.total, `at p=1 all ${s.total} stages are revealed`)
      check(s.closingVisible, 'at p=1 the closing line is visible')
      await goTo(page, 0.1)
      s = await read(page)
      check(s.shown === 0, 'scrolling back un-builds the pipeline')
    }
    await goTo(page, 1)
    await page.screenshot({ path: `${OUT}${theme}-p100.png` })
    await page.close()
  }

  // Reduced motion: the finished pipeline, no pin, nothing hidden.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#chaos')
    const s = await read(page)
    check(!s.live, 'reduced motion: scene does not run')
    check(s.visibleStages === s.total, `reduced motion: all ${s.total} stages visible (${s.visibleStages})`)
    check(s.closingVisible, 'reduced motion: closing line visible')
    await page.evaluate(() => document.getElementById('chaos').scrollIntoView())
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${OUT}reduced.png` })
    await page.close()
  }

  // Phone: no horizontal scroll, final state fits the screen.
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#chaos')
    await goTo(page, 1)
    const s = await read(page)
    check(s.scrollWidth <= 390, `phone: no horizontal scroll (scrollWidth ${s.scrollWidth})`)
    const fits = await page.evaluate(() => {
      const pin = document.querySelector('.cx__pin')
      return pin.scrollHeight <= pin.clientHeight + 1
    })
    check(fits, 'phone: pinned content fits the screen height')
    await page.screenshot({ path: `${OUT}phone-p100.png` })
    await page.close()
  }
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} check(s) FAILED` : '\nall chaos checks passed')
process.exit(failures.length ? 1 : 0)
