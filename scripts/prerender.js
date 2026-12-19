// Renders every public route to static HTML after `vite build`, so the site
// serves real content to crawlers and AI assistants rather than an empty shell.
// Hosting still needs an SPA fallback for anything not listed here.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import services from '../src/data/services.js'
import { PATH_REDIRECTS } from '../src/data/redirects.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')

const SITE_NAME = 'Uplearn.io'

const ROUTES = [
  {
    url: '/',
    title: `${SITE_NAME} | Expertise Capture for AI Agents`,
    description:
      'Your AI agents have your data but not your judgment. We capture how your best people actually decide and turn it into knowledge your agents can use, without weeks of expert interviews.',
  },
  {
    url: '/expertise-capture',
    title: `Expertise Capture for AI Agents | ${SITE_NAME}`,
    description:
      'Capture the cues, exceptions and escalation instincts your experts never wrote down, and package them for your agent platform with the evaluation set to check them.',
  },
  {
    url: '/method',
    title: `The Uplearn.io Method: Capture, Confirm, Apply`,
    description:
      'Automated capture from work that already happened, experts confirming drafts instead of sitting through interviews, and knowledge packaged for your agents.',
  },
  {
    url: '/services',
    title: `Services | ${SITE_NAME}`,
    description:
      'Expertise-to-Agent capture, agent evaluation built from confirmed expert cases, and human-AI work design that decides which calls stay with people.',
  },
  {
    url: '/industries',
    title: `Industries | ${SITE_NAME}`,
    description:
      'Insurance, field service, utilities, healthcare operations, financial operations and IT security: where expert judgment drives the outcome and the experienced are retiring.',
  },
  {
    url: '/why-uplearn',
    title: `Why Uplearn.io | Expertise Capture for AI Agents`,
    description:
      'Platform vendors give you the runtime. Consultancies give you the strategy. Neither gets the reasoning out of your experts and into a form an agent can use.',
  },
  {
    url: '/security',
    title: `Security & Data | ${SITE_NAME}`,
    description:
      'You scope the sources, experts confirm before anything is used, every captured item is traceable to a case and a person, and you own the output.',
  },
  {
    url: '/about',
    title: `About | ${SITE_NAME}`,
    description:
      'Twenty years of knowledge elicitation, thirty years of systems engineering, and operating experience: the three things expertise capture for agents has to sit between.',
  },
  {
    url: '/contact',
    title: `Contact | ${SITE_NAME}`,
    description:
      'Which role would hurt most to lose? Book a scoping call and we will tell you whether there is enough of a record to capture from.',
  },
  ...services
    .filter((service) => !service.core)
    .map((service) => ({
      url: service.path,
      title: `${service.title} | ${SITE_NAME}`,
      description: service.oneLine,
    })),
]

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function applyMeta(html, { title, description }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(title)}</title>`)
    .replace(
      /<meta name="description" content="[\s\S]*?"\s*\/?>/,
      `<meta name="description" content="${escapeAttribute(description)}" />`,
    )
}

const { render } = await import(path.join(root, 'dist-ssr', 'entry-server.js'))
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: could not find the root container in dist/index.html')
}

for (const route of ROUTES) {
  const html = applyMeta(template, route).replace(
    '<div id="root"></div>',
    `<div id="root">${render(route.url)}</div>`,
  )

  const outFile =
    route.url === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.url.slice(1), 'index.html')

  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, html)
  console.log(`prerendered ${route.url}`)
}

// URLs the earlier supply-chain positioning published. A host-level 301 is the
// right answer where you can configure one; these stubs are what a plain static
// host serves in the meantime. They deliberately skip the app bundle, so a
// crawler follows the canonical link and a browser never hydrates the wrong
// markup for the page it is leaving.
async function writeRedirectStub(fromPath, target) {
  const stub = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${escapeAttribute(target)}" />
    <link rel="canonical" href="${escapeAttribute(target)}" />
    <title>Moved | ${SITE_NAME}</title>
  </head>
  <body>
    <p>This page has moved to <a href="${escapeAttribute(target)}">${escapeAttribute(target)}</a>.</p>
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

console.log(
  `prerender: wrote ${ROUTES.length} routes and ${redirectEntries.length} redirect stubs`,
)
