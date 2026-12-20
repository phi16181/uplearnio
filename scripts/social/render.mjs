// Renders the LinkedIn lead-generation graphics.
//
//   node scripts/social/render.mjs                  all of them
//   node scripts/social/render.mjs post-1-judgment  just one
//
// Square 1200x1200 is the shape LinkedIn gives the most vertical space to in
// the feed. Rendered at 2x and downscaled, so the type stays sharp on a
// retina phone. Needs ImageMagick `convert` on the path.
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

const require = createRequire('/opt/node22/lib/node_modules/')
const { chromium } = require('playwright')

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = process.env.SOCIAL_OUT || path.join(here, 'out')
const SIZE = 1200
const SCALE = 2

const POSTS = [
  'post-1-judgment', 'post-2-exception', 'post-3-confirm',
  'post-4-why', 'post-5-what', 'post-6-gap',
]

const wanted = process.argv[2] ? [process.argv[2]] : POSTS
for (const name of wanted) {
  if (!POSTS.includes(name)) throw new Error(`unknown graphic: ${name}. One of: ${POSTS.join(', ')}`)
}

fs.mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: SIZE, height: SIZE },
  deviceScaleFactor: SCALE,
})

for (const name of wanted) {
  const file = path.join(here, `${name}.html`)
  await page.goto('file://' + file, { waitUntil: 'networkidle' })

  // The canvas is fixed, so overflow would crop silently. Fail loudly instead.
  const overflow = await page.evaluate(() => ({
    h: document.body.scrollHeight,
    w: document.body.scrollWidth,
  }))
  if (overflow.h > SIZE || overflow.w > SIZE) {
    throw new Error(`${name} renders ${overflow.w}x${overflow.h}, past the ${SIZE}px canvas`)
  }

  const big = path.join(outDir, `${name}@2x.png`)
  const out = path.join(outDir, `uplearn-linkedin-${name.replace(/^post-\d-/, '')}.png`)
  await page.screenshot({ path: big })
  execFileSync('convert', [big, '-resize', `${SIZE}x${SIZE}`, '-strip', out])
  fs.unlinkSync(big)
  console.log(`${name} -> ${out}`)
}

await browser.close()
