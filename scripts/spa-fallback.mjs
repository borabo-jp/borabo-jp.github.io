// GitHub Pages has no server-side routing: serve index.html for unknown paths by copying it to 404.html,
// so a hard refresh on /work/<id> loads the app, which then renders the sheet (or its not-found page).
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
copyFileSync(`${dist}index.html`, `${dist}404.html`)
console.log('spa-fallback: dist/404.html written')
