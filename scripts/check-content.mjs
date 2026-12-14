// Content guard: no client, brand or vendor names and no template placeholders in source or build output.
// Usage: node scripts/check-content.mjs            scans src/, public/, index.html and dist/ (if built)
//        node scripts/check-content.mjs --self-test  proves the scanner catches what it should
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname, relative } from 'node:path'

export const FORBIDDEN = [
  'chewy', 'walmart', 'barkpotty', 'doggielawn', 'kittylawn', 'petipet', 'avalon', 'bruizex', 'pomona',
  'striv', 'innovate', 'amvilab', 'buckle', 'garniyarn', 'sinova', 'daton', 'PLACEHOLDER',
]

const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.html', '.svg', '.json', '.txt', '.xml', '.md', '.webmanifest'])
const SKIP_DIRS = new Set(['node_modules', '.git', 'out'])

/** Returns [{ line, term }] for every forbidden term found in `text` (case-insensitive). */
export function scanText(text) {
  const hits = []
  text.split('\n').forEach((line, i) => {
    const lower = line.toLowerCase()
    for (const term of FORBIDDEN) {
      // PLACEHOLDER is the template's marker (upper case); the HTML `placeholder` attribute is legitimate.
      const found = term === 'PLACEHOLDER' ? line.includes(term) : lower.includes(term.toLowerCase())
      if (found) hits.push({ line: i + 1, term })
    }
  })
  return hits
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) yield* walk(path)
    else if (TEXT_EXT.has(extname(path).toLowerCase())) yield path
  }
}

function run() {
  const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
  const targets = ['src', 'public', 'dist'].map((d) => join(root, d)).filter(existsSync)
  const files = [join(root, 'index.html'), ...targets.flatMap((t) => [...walk(t)])]
  const failures = []
  for (const file of files) {
    if (!existsSync(file)) continue
    for (const hit of scanText(readFileSync(file, 'utf8'))) failures.push(`${relative(root, file)}:${hit.line}: ${hit.term}`)
  }
  if (failures.length) {
    console.log(failures.join('\n'))
    console.log(`\ncontent check FAILED: ${failures.length} hit(s)`)
    process.exit(1)
  }
  console.log('content clean')
}

if (process.argv.includes('--self-test')) {
  const found = scanText('a Chewy export\nclean line\nPLACEHOLDER - tell me what to put here').map((h) => h.term)
  const ok = found.includes('chewy') && found.includes('PLACEHOLDER') && scanText('nothing to see').length === 0
  console.log(ok ? 'self-test PASS' : 'self-test FAIL')
  process.exit(ok ? 0 : 1)
} else if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  run()
}
