// E2E check for the Home BPO career timeline.
// Usage: BASE=http://localhost:5190 node scripts/check-career.mjs   (screens -> scripts/out/career/)
import { chromium } from 'playwright'
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE = process.env.BASE ?? 'http://localhost:5190'
const OUT = fileURLToPath(new URL('./out/career/', import.meta.url))
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const failures = []
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
  if (!ok) failures.push(message)
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const section = page.locator('#career')
  check((await section.count()) === 1, '#career section exists')
  if ((await section.count()) === 1) {
    const entries = section.locator('li.cr__role-item')
    check((await entries.count()) === 9, `timeline has 9 entries (${await entries.count()})`)
    const first = (await section.locator('li.cr__group').first().innerText()).toLowerCase()
    check(first.includes('ams management') && first.includes('feb 2026'), 'newest entry is AMS Management, Feb 2026')
    const all = (await section.innerText()).toLowerCase()
    check(all.includes('alorica') && /alorica[\s\S]{0,200}workforce/.test(all), 'Alorica entry carries the Workforce department')
    check(all.includes('daily performance') && all.includes('absenteeism'), 'mentions daily performance and absenteeism reporting')
    await section.scrollIntoViewIfNeeded(); await section.locator('li.cr__group').last().scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${OUT}career.png` })
  }
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await phone.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  check((await phone.evaluate(() => document.documentElement.scrollWidth)) <= 390, 'phone: no horizontal scroll')
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} check(s) FAILED` : '\nall career checks passed')
process.exit(failures.length ? 1 : 0)
