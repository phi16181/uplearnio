// Renders one social card per route into public/og/. Run it when a page's
// ogTitle changes; the output is committed, so deploying needs no browser.
//
//   node scripts/og-images.mjs
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

import { PAGES, SITE_NAME, ogImagePath } from '../src/data/seo.js'

const require = createRequire('/opt/node22/lib/node_modules/')
const { chromium } = require('playwright')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'og')

const MARK = `<svg width="54" height="54" viewBox="0 0 40 40" fill="none">
  <circle cx="20" cy="10" r="5" fill="#38bdf8"/>
  <g stroke="#f6f9fd" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 15v7"/><path d="M9 22h22"/>
    <path d="M9 22v3.3"/><path d="M20 22v3.3"/><path d="M31 22v3.3"/>
    <circle cx="9" cy="29.5" r="4.2"/><circle cx="20" cy="29.5" r="4.2"/><circle cx="31" cy="29.5" r="4.2"/>
  </g>
</svg>`

function card(page) {
  const eyebrow = page.path === '/' ? 'Expertise capture for AI agents' : page.name
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; }
    body {
      width: 1200px; height: 630px; display: flex; flex-direction: column;
      justify-content: space-between; padding: 72px 80px;
      background:
        radial-gradient(900px 520px at 88% 8%, rgba(56,189,248,0.20), transparent 62%),
        radial-gradient(640px 420px at 4% 98%, rgba(14,165,233,0.14), transparent 60%),
        #070c17;
      color: #f8fafc;
      font-family: Inter, -apple-system, "Segoe UI", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand span { font-size: 30px; font-weight: 700; letter-spacing: -0.02em; }
    .brand .tld { color: #38bdf8; font-weight: 600; }
    h1 {
      font-size: ${page.ogTitle.length > 54 ? 60 : 70}px; font-weight: 700;
      line-height: 1.1; letter-spacing: -0.03em; max-width: 960px; text-wrap: balance;
    }
    .foot { display: flex; align-items: center; gap: 18px; }
    .eyebrow {
      font-size: 19px; font-weight: 600; letter-spacing: 0.14em;
      text-transform: uppercase; color: #38bdf8; white-space: nowrap;
    }
    .rule { flex: 1; height: 1px; background: rgba(148,163,184,0.3); }
    .url { font-size: 19px; color: #94a3b8; }
  </style></head><body>
    <div class="brand">${MARK}<span>Uplearn<span class="tld">.io</span></span></div>
    <h1>${page.ogTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h1>
    <div class="foot">
      <span class="eyebrow">${eyebrow}</span><span class="rule"></span><span class="url">uplearn.io</span>
    </div>
  </body></html>`
}

await mkdir(outDir, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })

for (const entry of PAGES) {
  await page.setContent(card(entry), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const file = path.join(root, 'public', ogImagePath(entry.path))
  await page.screenshot({ path: file, type: 'jpeg', quality: 88 })
  console.log(`og ${entry.path} -> ${path.relative(root, file)}`)
}

await browser.close()
console.log(`${SITE_NAME}: wrote ${PAGES.length} social cards`)
