# Uplearn.io

A fast, prerendered React site for uplearn.io (previously WordPress/Elementor), built with Vite.

Uplearn.io is a consulting practice that **captures how a company's best people think and turns it
into knowledge AI agents can use**. The argument the whole site rests on: agents already have the
documents and the data, and still fail on the cases experts find easy, because the cues,
exceptions and escalation instincts that make an expert good were never written down.

The method is **Capture, Confirm, Apply**. Capture is automated and reads work that already
happened, so experts are never booked into interview marathons. They are only ever asked to
confirm or correct a draft, and nothing enters a knowledge pack until one of them does.

Three services, all of them agent work:

| Service | URL |
|---|---|
| Expertise-to-Agent (core) | `/expertise-capture` |
| Agent Evaluation | `/services/agent-evaluation` |
| Human-AI Work Design | `/services/human-ai-work-design` |

## Why it's fast
- No WordPress/PHP/MySQL request cycle: this compiles to static HTML/JS/CSS served from a CDN.
- No page-builder (Elementor) runtime overhead or plugin bloat.
- No external fonts or heavy images: visuals are inline SVG/CSS.
- Every public route is prerendered to static HTML at build time, then hydrated, so crawlers
  and AI assistants get real content and users still get client-side routing after first paint.

## Pages
- `/`: Home
- `/expertise-capture`: The core service, in long form
- `/method`: Capture, Confirm, Apply
- `/services`: Service index
- `/services/:slug`: The two non-core services
- `/industries`: Where the missing judgment costs the most
- `/why-uplearn`: Alternatives compared, what makes this defensible, the research
- `/security`: Security and data handling
- `/about`: About
- `/contact`: Scoping-call form

Everything the earlier supply-chain positioning published (`/practices`, `/practices/:slug`,
`/courses`, `/courses/:slug`, `/capability-assessment`) redirects into the structure above.

## Content

Page copy that repeats, or that drives more than one page, lives in `src/data/`:

| File | What it drives |
|---|---|
| `services.js` | The three services: nav, footer, cards, and both service page templates |
| `method.js` | The three method steps and the conventional-vs-Uplearn.io contrast table |
| `industries.js` | The six industry cards and the industry detail page |
| `research.js` | Proof stats, the cited research list, the alternatives comparison, the moat pillars |
| `redirects.js` | Every retired URL and where it now goes |

`CORE_SERVICE_PATH` and the `core: true` flag in `services.js` are what make the core service
live at its own top-level URL while still appearing in the service index; `ServiceDetail`
bounces `/services/expertise-to-agent` to it rather than serving the page twice.

`redirects.js` is the single source of truth for retired URLs: the router reads it for
client-side navigation and `scripts/prerender.js` reads the same map to emit static stubs.
Add a retired path in one place and both follow.

### Two editorial rules

**No durations anywhere.** No page states an engagement length, a phase length or a session
cadence. Scoping happens per client, on the call.

**No pricing anywhere**, including in code comments.

## Research claims

Every statistic on the site carries a named source, and `src/data/research.js` is the only
place they are defined. A claim without a source either gets one or does not ship. Check the
cited reports before reusing a figure elsewhere.

## Logo

The mark is the Lineage drawing: one source at the top, passed down to the people and systems
that come after.

`src/components/Logo.jsx` renders it inline rather than loading an image file. The outline is
`currentColor`, so the mark takes the text color of whatever sits around it and needs no second
file for dark and light grounds. Only the accent is fixed, through `--logo-accent`, which steps
from the brighter sky blue on dark grounds to a deeper one on light. The wordmark beside it is
live text, which keeps it crisp at any size and lets it recolour with the theme.

| File | Use |
|---|---|
| `src/components/Logo.jsx` | Header and footer. Exports `Logo` (mark plus wordmark) and `LogoMark` |
| `public/favicon.svg` | Browser tab. Carries its own `prefers-color-scheme` rule, so it follows the operating system theme |
| `public/favicon.png` | 180px fallback and Apple touch icon. A PNG cannot follow the theme, so it ships on its own navy ground |
| `public/uplearn-mark-on-dark.svg` | Email signatures, decks, anywhere `currentColor` is unavailable |
| `public/uplearn-mark-on-light.svg` | The same, for light grounds |

The favicon is drawn with heavier strokes than the site mark. That is optical sizing for 16px,
not a different logo: the web weights close up at tab size.

## Screenshots

`src/components/ScreenshotFrame.jsx` renders an image when passed a `src`, and a deliberately
visible **placeholder** when not, so nothing ships looking like a finished product screenshot
when it isn't one. Every frame on the site now has a real image.

Four of them are built from committed HTML under `scripts/mocks/`, which share `chrome.css`.
`node scripts/mocks/render.mjs <name>` re-renders one into `src/assets/`, or all of them with no
argument, so a copy change is an edit and a command rather than a rebuild. It fails rather than
crops when a mock outgrows its canvas.

## Contact form

`src/pages/Contact.jsx` posts to `api/contact.js`, a Vercel function that sends the message on
through [Resend](https://resend.com). Vercel serves anything under `api/` at `/api/<name>`
regardless of the framework, so this runs beside the static build and changes nothing about how
the site is built.

Mail goes over Resend's HTTPS API rather than SMTP: a serverless function has no local mail
transport, and holding an SMTP connection open from one is unreliable.

### Setting it up

1. **Verify a sending domain in Resend.** Use a subdomain, `mail.uplearn.io`, not the apex.
   Adding a sender's SPF record to `uplearn.io` itself risks the records that deliver the inbox.
   Resend gives you the DKIM and SPF records to add at your DNS host.
2. **Add the environment variables** to the Vercel project, for Production *and* Preview:

   | Variable | Required | Default |
   | :------- | :------- | :------ |
   | `RESEND_API_KEY` | yes | none |
   | `CONTACT_TO` | no | `ben@uplearn.io` |
   | `CONTACT_FROM` | no | `Uplearn.io <forms@mail.uplearn.io>` |

   `CONTACT_FROM` must sit on the domain verified in step 1.
3. **Check the routing** with `curl https://uplearn.io/api/contact`. It answers
   `{"ok":true,"configured":true}` once the key is set, `configured:false` if it is missing, and
   HTML if a catch-all rewrite is swallowing `/api` (there is none today, so this is a
   regression check rather than an expected problem).

Until a key is set the endpoint answers 503 and the form falls back to the visitor's own mail
client, so a missing key loses nobody.

### What it does with a submission

The visitor's address goes in `Reply-To`, never `From`: putting it in `From` is the forged
sender that gets mail filed as spam. `From` stays on the verified domain, so you reply from your
inbox and it reaches them.

Spam is handled by a hidden field and a minimum fill time, both in `api/contact.js`. A
submission that trips either is accepted as far as the visitor can see, which is the point, but
it is logged rather than dropped without trace, so a real one caught by mistake is recoverable
from the function log. Neither check replaces a real challenge if this ever draws targeted
abuse; Cloudflare Turnstile or Vercel's firewall is the next step.

## Getting started
```
npm install
npm run dev            # local dev server
npm run build          # client build + SSR build + prerender -> dist/
npm run build:client   # client build only, no prerender
npm run preview        # preview the production build locally
```

`npm run build` runs four steps: the `npm run seo` gate, a client build, an SSR build of
`src/entry-server.jsx` into `dist-ssr/`, and `scripts/prerender.js`, which renders each public
route and writes `dist/<route>/index.html` with a full route-specific head. New public routes
need an entry in `PAGES` in `src/data/seo.js`.

`vite preview` applies its SPA fallback before looking for nested `index.html` files, which
would serve the home page for every path and hide prerendering bugs entirely. The
`servePrerendered` plugin in `vite.config.js` resolves `dist/<path>/index.html` first so the
preview matches what a static host actually serves.

## SEO

`src/data/seo.js` is the single source of truth for everything that lands in a page's
`<head>`. Each entry in `PAGES` carries the path, title, meta description, `ogTitle` for the
social card, a schema type and a sitemap priority. Nothing is hardcoded in a component, and
`scripts/prerender.js` reads the same file, so one edit updates the rendered head, the
sitemap, the canonical and the social card together.

Each prerendered page gets a canonical URL, the full Open Graph and Twitter card set, a
JSON-LD `@graph`, and a 1200x630 social image. Non-home pages also get a `BreadcrumbList`.
Schema types in use: `Organization` and `WebSite` on the home page, `Service` on service
pages, `AboutPage` plus `Person` on About, `ContactPage` on Contact, `WebPage` elsewhere.

The build writes `dist/sitemap.xml` (public routes only, retired URLs excluded) and
`dist/robots.txt`. Redirect stubs are deliberately **not** disallowed in robots.txt: a crawler
has to fetch one to see its `noindex` and canonical link.

```
npm run seo            # lint titles, descriptions and schema; the build gate
npm run og             # regenerate public/og/*.jpg social cards via Playwright
SITE_URL=https://uplearn.io npm run build       # override the production origin
```

`scripts/check-seo.js` fails the build on a missing, duplicate or out-of-range title or
description (titles 35 to 62 characters, descriptions 130 to 165), or a missing `ogTitle` or
schema type. It runs before Vite, so a bad entry never reaches a deploy.

The social cards in `public/og/` are committed so a deploy needs no browser. Rerun `npm run
og` after changing any `ogTitle` or the logo.

The production origin defaults to `DEFAULT_SITE_URL` in `src/data/seo.js`. Canonicals, the
sitemap and absolute OG image URLs all derive from it, so set `SITE_URL` at build time if the
site is served from a different origin.

## Deploying
This is a static site. `npm run build` outputs a `dist/` folder you can deploy to Netlify,
Vercel, Cloudflare Pages, GitHub Pages, or any static host/CDN. Prerendered routes are served
as real files, and retired URLs get a `<meta http-equiv="refresh">` stub with a canonical link
and `noindex`. Configure host-level 301s for those paths where you can. The stubs are what a
plain static host serves in the meantime. Still configure an SPA fallback to `index.html` for
anything not prerendered.

The site is served from `www.uplearn.io`, and the apex 308s to it, so canonicals point at `www`
to match. Keep those two facts in step: a canonical that redirects is a contradictory signal, and
it is the kind of thing that survives a long time unnoticed. If the serving host ever moves to the
apex, flip `DEFAULT_SITE_URL` in `src/data/seo.js` in the same change.

## Images
Imagery beyond the logo is inline SVG/CSS rather than re-hosted JPEGs, which keeps the site
fast. Swap in real photos any time by adding files to `src/assets/` and importing them where
needed.
