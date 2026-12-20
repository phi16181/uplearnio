// Renders one product mock in this directory into src/assets/. The mocks stand
// in for screenshots of the experience capture platform on /method and
// /expertise-capture; their HTML is committed so the copy can be edited and the
// image regenerated without rebuilding it.
//
//   node scripts/mocks/render.mjs capture        (one)
//   node scripts/mocks/render.mjs               (all)
//
// Needs ImageMagick's `convert` for the WebP step.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const run = promisify(execFile)
const require = createRequire('/opt/node22/lib/node_modules/')
const { chromium } = require('playwright')

const here = path.dirname(fileURLToPath(import.meta.url))
const assets = path.join(here, '..', '..', 'src', 'assets')

// Logical size each mock is laid out at, rendered at 3x and downscaled to
// WIDTH so the labels stay legible at the ~511px the figure occupies.
const SIZE = { width: 820, height: 660 }
const SCALE = 3
const WIDTH = 1230

const MOCKS = {
  capture: 'method-capture.webp',
  confirm: 'method-confirm.webp',
  apply: 'method-apply.webp',
  'decision-case': 'decision-case.webp',
}

const wanted = process.argv[2] ? [process.argv[2]] : Object.keys(MOCKS)
for (const name of wanted) {
  if (!MOCKS[name]) throw new Error(`unknown mock "${name}", expected one of ${Object.keys(MOCKS).join(', ')}`)
}

const browser = await chromium.launch()
for (const name of wanted) {
  const page = await browser.newPage({ viewport: SIZE, deviceScaleFactor: SCALE })
  await page.goto('file://' + path.join(here, `${name}.html`))
  await page.waitForTimeout(400)
  const overflow = await page.evaluate(() => document.body.scrollHeight)
  if (overflow > SIZE.height) {
    throw new Error(`${name}.html is ${overflow}px tall, taller than the ${SIZE.height}px canvas`)
  }
  const png = path.join(here, `.${name}.png`)
  await page.screenshot({ path: png })
  await page.close()
  const out = path.join(assets, MOCKS[name])
  await run('convert', [png, '-resize', `${WIDTH}x`, '-quality', '88', out])
  await run('rm', [png])
  console.log(`${name} -> src/assets/${MOCKS[name]}`)
}
await browser.close()
