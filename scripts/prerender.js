// Renders every public route to static HTML after `vite build`, so the site
// serves real content to crawlers and AI assistants rather than an empty shell.
// Also writes the canonical, Open Graph and JSON-LD head, plus sitemap.xml and
// robots.txt. Hosting still needs an SPA fallback for anything not listed here.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import services from '../src/data/services.js'
import { PATH_REDIRECTS } from '../src/data/redirects.js'
import {
  DEFAULT_SITE_URL,
  PAGES,
  SITE_NAME,
  buildJsonLd,
  ogImagePath,
} from '../src/data/seo.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')

// Deploys to another host override this: SITE_URL=https://www.uplearn.io npm run build
const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
const TWITTER_HANDLE = '@UpLearnio'
const BUILD_DATE = new Date().toISOString().slice(0, 10)

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function meta(attr, name, content) {
  return `    <meta ${attr}="${name}" content="${escapeAttribute(content)}" />`
}

function canonicalUrl(routePath) {
  return `${SITE_URL}${routePath === '/' ? '/' : routePath}`
}

function headFor(page) {
  const url = canonicalUrl(page.path)
  const image = `${SITE_URL}${ogImagePath(page.path)}`
  const ogTitle = page.ogTitle || page.title

  // JSON.stringify can emit `</script>` inside a string value and close the
  // block early; escaping `<` is the standard guard.
  const jsonLd = JSON.stringify(buildJsonLd(page, SITE_URL, services)).replaceAll('<', '\\u003c')

  return [
    `    <link rel="canonical" href="${escapeAttribute(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', ogTitle),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${ogTitle} (${SITE_NAME})`),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:site', TWITTER_HANDLE),
    meta('name', 'twitter:title', ogTitle),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', image),
    `    <script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n')
}

function applyHead(html, page) {
  const withText = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(page.title)}</title>`)
    .replace(
      /<meta name="description" content="[\s\S]*?"\s*\/?>/,
      `<meta name="description" content="${escapeAttribute(page.description)}" />`,
    )

  if (!withText.includes('</head>')) {
    throw new Error('prerender: template has no </head> to extend')
  }
  return withText.replace('</head>', `${headFor(page)}\n  </head>`)
}

const { render } = await import(path.join(root, 'dist-ssr', 'entry-server.js'))
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: could not find the root container in dist/index.html')
}

for (const page of PAGES) {
  const html = applyHead(template, page).replace(
    '<div id="root"></div>',
    `<div id="root">${render(page.path)}</div>`,
  )

  const outFile =
    page.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, page.path.slice(1), 'index.html')

  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, html)
  console.log(`prerendered ${page.path}`)
}

// URLs the earlier supply-chain positioning published. A host-level 301 is the
// right answer where you can configure one; these stubs are what a plain static
// host serves in the meantime. They deliberately skip the app bundle, so a
// crawler follows the canonical link and a browser never hydrates the wrong
// markup for the page it is leaving. They are left out of the sitemap and are
// not blocked in robots.txt, because a crawler has to fetch one to see that it
// has moved.
async function writeRedirectStub(fromPath, target) {
  const absolute = `${SITE_URL}${target}`
  const stub = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${escapeAttribute(target)}" />
    <link rel="canonical" href="${escapeAttribute(absolute)}" />
    <title>Moved | ${SITE_NAME}</title>
  </head>
  <body>
    <p>This page has moved to <a href="${escapeAttribute(target)}">${escapeAttribute(absolute)}</a>.</p>
  </body>
</html>
`

  const outFile = path.join(distDir, fromPath, 'index.html')
  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, stub)
  console.log(`redirect stub ${fromPath ? `/${fromPath}` : '/'} -> ${target}`)
}

const redirectEntries = Object.entries(PATH_REDIRECTS)
for (const [from, target] of redirectEntries) {
  await writeRedirectStub(from.replace(/^\//, ''), target)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (page) => `  <url>
    <loc>${escapeAttribute(canonicalUrl(page.path))}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap)

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
await writeFile(path.join(distDir, 'robots.txt'), robots)

console.log(
  `prerender: ${PAGES.length} routes, ${redirectEntries.length} redirect stubs, sitemap.xml and robots.txt at ${SITE_URL}`,
)
