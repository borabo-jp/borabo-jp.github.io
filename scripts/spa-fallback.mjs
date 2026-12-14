// GitHub Pages has no server-side routing. Copy index.html to 404.html (unknown paths load the app), and
// also write dist/<path>/index.html for every sitemap URL so those URLs answer 200, not 404.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
copyFileSync(`${dist}index.html`, `${dist}404.html`)
const paths = [...readFileSync(`${dist}sitemap.xml`, 'utf8').matchAll(/<loc>[^<]*?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]).filter((p) => p !== '/')
for (const path of paths) {
  mkdirSync(`${dist}${path}`, { recursive: true })
  copyFileSync(`${dist}index.html`, `${dist}${path}/index.html`)
}
console.log(`spa-fallback: 404.html + ${paths.length} route folders`)
