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
`currentColor`, so the mark takes the text colour of whatever sits around it and needs no second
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

`src/components/ScreenshotFrame.jsx` renders a deliberately visible **placeholder** when no
`src` is passed, so nothing ships looking like a finished product screenshot when it isn't one.
To drop in a real image, add it to `src/assets/` and pass it as `src` with an `alt`.

## Contact form

There is no backend. `src/pages/Contact.jsx` composes a pre-filled `mailto:` in the visitor's
own mail client. Fine as an interim, but it loses anyone without a configured desktop client.
Replace `buildMailto()` with a POST to a real form endpoint when one exists; the fields are
already named for it.

## Getting started
```
npm install
npm run dev            # local dev server
npm run build          # client build + SSR build + prerender -> dist/
npm run build:client   # client build only, no prerender
npm run preview        # preview the production build locally
```

`npm run build` runs three steps: a client build, an SSR build of `src/entry-server.jsx` into
`dist-ssr/`, and `scripts/prerender.js`, which renders each public route and writes
`dist/<route>/index.html` with a route-specific `<title>` and meta description. New public
routes need an entry in the `ROUTES` array in that script (the two non-core service pages are
generated from `src/data/services.js` automatically).

`vite preview` applies its SPA fallback before looking for nested `index.html` files, which
would serve the home page for every path and hide prerendering bugs entirely. The
`servePrerendered` plugin in `vite.config.js` resolves `dist/<path>/index.html` first so the
preview matches what a static host actually serves.

## Deploying
This is a static site. `npm run build` outputs a `dist/` folder you can deploy to Netlify,
Vercel, Cloudflare Pages, GitHub Pages, or any static host/CDN. Prerendered routes are served
as real files, and retired URLs get a `<meta http-equiv="refresh">` stub with a canonical link
and `noindex`. Configure host-level 301s for those paths where you can. The stubs are what a
plain static host serves in the meantime. Still configure an SPA fallback to `index.html` for
anything not prerendered.

## Images
Imagery beyond the logo is inline SVG/CSS rather than re-hosted JPEGs, which keeps the site
fast. Swap in real photos any time by adding files to `src/assets/` and importing them where
needed.
