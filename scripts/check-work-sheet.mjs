// E2E check for the Work bento and case-study sheets.
// Usage: BASE=http://localhost:5190 node scripts/check-work-sheet.mjs   (screens -> scripts/out/work-sheet/)
import { chromium } from 'playwright'
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const BASE = process.env.BASE ?? 'http://localhost:5190'
const OUT = fileURLToPath(new URL('./out/work-sheet/', import.meta.url))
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
  const tiles = await page.locator('#work a.wb__tile').count()
  check(tiles === 6, `Home shows 6 case-study tiles (${tiles})`)
  await page.evaluate(() => document.getElementById('work').scrollIntoView())
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}bento.png` })
  check((await page.locator('.tm__item').count()) === 24, 'tech marquee shows 12 tools, twice for a seamless loop')
  check(await page.locator('a[href*="linkedin.com/in/john-patrick-borabo"]').count() > 0, 'LinkedIn link is on the page')
  await page.locator('.tm').screenshot({ path: `${OUT}marquee.png` })

  await page.goto(`${BASE}/work/looker-dashboard-demo`, { waitUntil: 'networkidle' })
  await page.waitForSelector('dialog[open] .sh__story')
  const text = (await page.locator('dialog[open]').innerText()).toLowerCase()
  check(text.includes('the problem') && text.includes('what i built') && text.includes('the outcome'), 'sheet shows problem, what I built and outcome')
  check(text.includes('bigquery'), 'sheet shows the stack chips')
  await page.screenshot({ path: `${OUT}sheet.png` })

  await page.reload({ waitUntil: 'networkidle' })
  check((await page.locator('dialog[open] .sh__story').count()) === 1, 'sheet survives a hard reload on its URL')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(700)
  check((await page.locator('dialog[open]').count()) === 0, 'Escape closes the sheet')

  await page.goto(`${BASE}/work/kpi-dashboards`, { waitUntil: 'networkidle' })
  await page.waitForSelector('dialog[open] .sh__story')
  check((await page.locator('dialog[open] a[target=_blank] img').count()) === 0, 'screenshots are not links that open a new tab')
  const pages = page.context().pages().length
  await page.locator('dialog[open] button.sh__shot').first().click()
  await page.waitForTimeout(400)
  check((await page.locator('dialog.lb[open]').count()) === 1, 'clicking a screenshot opens the in-page preview')
  check(page.context().pages().length === pages, 'no new tab opened')
  await page.screenshot({ path: `${OUT}lightbox.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  check((await page.locator('dialog.lb[open]').count()) === 0 && (await page.locator('dialog[open]').count()) === 1, 'Escape closes only the preview')

  await page.goto(`${BASE}/work/no-such-study`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  check((await page.locator('dialog[open]').count()) === 0, 'unknown case study opens no sheet and shows Home')

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await phone.goto(`${BASE}/work/macro-report-automation`, { waitUntil: 'networkidle' })
  await phone.waitForSelector('dialog[open] .sh__story')
  check((await phone.evaluate(() => document.documentElement.scrollWidth)) <= 390, 'phone: long title sheet has no horizontal scroll')
  await phone.screenshot({ path: `${OUT}phone-sheet.png` })
} finally {
  await browser.close()
}
console.log(failures.length ? `\n${failures.length} check(s) FAILED` : '\nall work-sheet checks passed')
process.exit(failures.length ? 1 : 0)
