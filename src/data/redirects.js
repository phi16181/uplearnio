// Every URL the earlier supply-chain positioning published, mapped onto the
// page that now covers the closest thing. Retired paths are emitted as static
// stubs at build time (see scripts/prerender.js) so crawlers follow a real
// redirect instead of hydrating the wrong markup.
export const PATH_REDIRECTS = {
  // v2 practice pages
  '/practices': '/services',
  '/practices/supply-chain-ai-roadmap': '/expertise-capture',
  '/practices/agentic-ai-supply-chain': '/expertise-capture',
  '/practices/learning-velocity': '/services',

  // v1 practice pages
  '/practices/ai-fluency': '/services',
  '/practices/agentic-ai': '/expertise-capture',
  '/practices/physical-ai': '/services',
  '/practices/learning-systems': '/services',
  '/practices/capability-assessment': '/expertise-capture',

  // the original course catalog
  '/courses': '/services',
  '/courses/ai-fluency': '/services',
  '/courses/agentic-ai': '/expertise-capture',
  '/courses/physical-ai': '/services',
  '/courses/learning-systems': '/services',
  '/courses/supply-chain-ai-roadmap': '/expertise-capture',
  '/courses/agentic-ai-supply-chain': '/expertise-capture',
  '/courses/learning-velocity': '/services',
  '/courses/ai-for-supply-chain': '/services',
  '/courses/generative-ai-fundamentals': '/services',
  '/courses/prompt-engineering': '/services',

  // one-off entry points
  '/capability-assessment': '/expertise-capture',
}

// Anything under these prefixes that we have not named explicitly still lands
// somewhere sensible rather than on a blank route.
export const PREFIX_FALLBACKS = [
  { prefix: '/courses/', target: '/services' },
  { prefix: '/practices/', target: '/services' },
]

export function resolveRedirect(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (PATH_REDIRECTS[clean]) return PATH_REDIRECTS[clean]
  const match = PREFIX_FALLBACKS.find((entry) => clean.startsWith(entry.prefix))
  return match ? match.target : null
}
