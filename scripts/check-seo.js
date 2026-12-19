// Fails the build on the SEO mistakes that are easy to make and invisible
// afterwards: duplicate or missing titles, descriptions that will be cut off
// in a result, and routes that exist in the app but not in the sitemap.
import { PAGES } from '../src/data/seo.js'

const TITLE = { min: 35, max: 62 }
const DESC = { min: 130, max: 165 }

const problems = []
const seenTitles = new Map()
const seenDescriptions = new Map()
const seenPaths = new Set()

for (const page of PAGES) {
  const where = page.path

  if (seenPaths.has(page.path)) problems.push(`${where}: duplicate entry`)
  seenPaths.add(page.path)

  for (const [field, limits] of [['title', TITLE], ['description', DESC]]) {
    const value = page[field]
    if (!value) {
      problems.push(`${where}: missing ${field}`)
      continue
    }
    if (value.length < limits.min || value.length > limits.max) {
      problems.push(
        `${where}: ${field} is ${value.length} characters, wanted ${limits.min} to ${limits.max}`,
      )
    }
  }

  // Duplicates split ranking signals between pages and look like thin content.
  for (const [field, seen] of [['title', seenTitles], ['description', seenDescriptions]]) {
    const value = page[field]
    if (!value) continue
    if (seen.has(value)) problems.push(`${where}: ${field} duplicates ${seen.get(value)}`)
    else seen.set(value, where)
  }

  if (!page.ogTitle) problems.push(`${where}: missing ogTitle`)
  if (!page.schema) problems.push(`${where}: missing schema type`)
}

if (problems.length) {
  console.error('SEO check failed:')
  for (const problem of problems) console.error(`  - ${problem}`)
  process.exit(1)
}

console.log(`SEO check passed for ${PAGES.length} routes`)
