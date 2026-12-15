// Regression checks from the whole-branch review: hero CTA target, hero CV button, not-found page,
// short-phone scene fit, and GitHub Pages route folders. BASE defaults to the dev server.
import { chromium } from 'playwright'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE = process.env.BASE ?? 'http://localhost:5190'
const failures = []
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
  if (!ok) failures.push(message)
}
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
check(existsSync(`${dist}404.html`) && readFileSync(`${dist}404.html`, 'utf8') === readFileSync(`${dist}index.html`, 'utf8'), 'dist/404.html equals index.html')
check(existsSync(`${dist}contact/index.html`) && existsSync(`${dist}work/looker-dashboard-demo/index.html`), 'sitemap URLs have route folders (answer 200 on Pages)')

const browser = await chromium.launch()
try {
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await phone.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await phone.waitForTimeout(1500)
  check((await phone.locator('.hero a[download]').count()) === 1, 'hero has a Download CV button')
  await phone.locator('a.hero__cta', { hasText: 'See the work' }).click()
  await phone.waitForTimeout(2500)
  const top = await phone.evaluate(() => document.getElementById('work').getBoundingClientRect().top)
  check(Math.abs(top) < 300, `"See the work" lands on #work (work top ${Math.round(top)}px)`)

  const nf = await browser.newPage()
  await nf.goto(`${BASE}/no-such-page`, { waitUntil: 'networkidle' })
  check((await nf.locator('a', { hasText: 'Back home' }).count()) === 1, 'not-found page offers a Back home link')

  const short = await browser.newPage({ viewport: { width: 375, height: 548 }, isMobile: true, hasTouch: true })
  await short.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await short.evaluate(() => {
    const el = document.getElementById('chaos')
    const y = el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight)
    window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)
  })
  await short.waitForTimeout(800)
  const fits = await short.evaluate(() => {
    const pin = document.querySelector('.cx__pin')
    return pin.scrollHeight <= pin.clientHeight + 1
  })
  check(fits, 'short phone (375x548): chaos scene fits at the end state')
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} check(s) FAILED` : '\nall regression checks passed')
process.exit(failures.length ? 1 : 0)
