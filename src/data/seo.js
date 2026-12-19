// Everything the prerender step needs to write a complete <head>: titles,
// descriptions, canonical paths, Open Graph and JSON-LD. Page copy lives with
// the pages; this file is only what search engines and link unfurlers read.
//
// Titles aim for 50 to 60 characters and descriptions for 140 to 160, which is
// roughly what Google renders before truncating. Both are checked at build
// time by scripts/check-seo.js.

// Override at build time with SITE_URL=https://www.example.com npm run build.
export const DEFAULT_SITE_URL = 'https://www.uplearn.io'

export const SITE_NAME = 'Uplearn.io'
export const CONTACT_EMAIL = 'ben@uplearn.io'
export const FOUNDER = 'Benjamin Manning'

export const ADDRESS = {
  street: '3060 Mercer University Dr',
  locality: 'Atlanta',
  region: 'GA',
  postalCode: '30341',
  country: 'US',
}

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/uplearn-io/',
  'https://x.com/UpLearnio',
  'https://www.facebook.com/profile.php?id=61581394787873',
]

// One entry per indexable route. `schema` names the JSON-LD shape built below.
export const PAGES = [
  {
    path: '/',
    name: 'Home',
    title: 'Expertise Capture for AI Agents | Uplearn.io',
    description:
      'Your AI agents have your data but not your judgment. We capture how your best people decide and turn it into knowledge agents can use, without weeks of interviews.',
    ogTitle: 'Your agents have your data. They don\u2019t have your judgment.',
    schema: 'home',
    priority: '1.0',
  },
  {
    path: '/expertise-capture',
    name: 'Expertise Capture',
    title: 'Expertise-to-Agent: Capture What Experts Know | Uplearn.io',
    description:
      'Capture the cues, exceptions and escalation instincts your experts never wrote down, and package them for your agent platform with the test set that checks them.',
    ogTitle: 'Agents fail on what your experts never wrote down',
    schema: 'service',
    serviceSlug: 'expertise-to-agent',
    priority: '0.9',
  },
  {
    path: '/method',
    name: 'The Method',
    title: 'The Uplearn.io Method: Capture, Confirm, Apply',
    description:
      'Automated capture from work that already happened, experts confirming drafts instead of sitting through interviews, and knowledge packaged for your agents.',
    ogTitle: 'Capture, Confirm, Apply',
    schema: 'page',
    priority: '0.8',
  },
  {
    path: '/services',
    name: 'Services',
    title: 'Agent Services: Capture, Evaluation, Work Design | Uplearn.io',
    description:
      'Three services, all of them agent work: expertise capture for one role at a time, evaluation built from confirmed expert cases, and human-AI work design.',
    ogTitle: 'Three ways we work',
    schema: 'page',
    priority: '0.8',
  },
  {
    path: '/services/agent-evaluation',
    name: 'Agent Evaluation',
    title: 'Agent Evaluation Built From Expert Cases | Uplearn.io',
    description:
      'Generic benchmarks say the model is capable. We build test sets from real cases your experts confirmed, so you can see where your agent and your experts disagree.',
    ogTitle: 'Does your agent decide the way your experts decide?',
    schema: 'service',
    serviceSlug: 'agent-evaluation',
    priority: '0.7',
  },
  {
    path: '/services/human-ai-work-design',
    name: 'Human-AI Work Design',
    title: 'Human-AI Work Design: Who Owns Which Call | Uplearn.io',
    description:
      'Decide what the agent does, what the human owns, where the handoffs happen, and what people need on screen to trust an agent or overrule it.',
    ogTitle: 'Who owns which decision, and what happens at the boundary',
    schema: 'service',
    serviceSlug: 'human-ai-work-design',
    priority: '0.7',
  },
  {
    path: '/industries',
    name: 'Industries',
    title: 'Industries We Capture Expertise In | Uplearn.io',
    description:
      'Insurance, field service, utilities, healthcare, finance and IT security: where expert judgment drives the outcome and the people who have it are retiring.',
    ogTitle: 'Where the missing judgment costs the most',
    schema: 'page',
    priority: '0.7',
  },
  {
    path: '/why-uplearn',
    name: 'Why Uplearn.io',
    title: 'Why Uplearn.io | Expertise Capture for AI Agents',
    description:
      'Platform vendors give you the runtime. Consultancies give you the strategy. Neither gets the reasoning out of your experts and into a form an agent can use.',
    ogTitle: 'Everyone is building agents. Almost nobody is filling them.',
    schema: 'page',
    priority: '0.7',
  },
  {
    path: '/security',
    name: 'Security and Data',
    title: 'Security and Data Handling | Uplearn.io',
    description:
      'You scope the sources, experts confirm before anything is used, every captured item traces back to a case and a person, and you own the output at the end.',
    ogTitle: 'How we handle your experts\u2019 work',
    schema: 'page',
    priority: '0.5',
  },
  {
    path: '/about',
    name: 'About',
    title: 'About Uplearn.io: Knowledge Elicitation for Agents',
    description:
      'Twenty years of knowledge elicitation, thirty years of systems engineering, and operating experience: the three things expertise capture for agents sits between.',
    ogTitle: 'We got here from the other direction',
    schema: 'about',
    priority: '0.6',
  },
  {
    path: '/contact',
    name: 'Contact',
    title: 'Contact Uplearn.io: Book a Scoping Call',
    description:
      'Which role would hurt most to lose? Tell us the role and what your agents do today, and we will say whether there is enough of a record to capture from.',
    ogTitle: 'Which role would hurt most to lose?',
    schema: 'contact',
    priority: '0.6',
  },
]

export function getPage(path) {
  return PAGES.find((page) => page.path === path)
}

// Each page gets its own social card, rendered by scripts/og-images.mjs.
export function ogImagePath(path) {
  const slug = path === '/' ? 'home' : path.slice(1).replace(/\//g, '-')
  return `/og/${slug}.jpg`
}

function organization(siteUrl) {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon.png`,
    email: CONTACT_EMAIL,
    description:
      'Uplearn.io captures how a company\u2019s best people think and turns it into knowledge AI agents can use.',
    founder: { '@type': 'Person', name: FOUNDER },
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    sameAs: SOCIAL_PROFILES,
  }
}

function breadcrumbs(siteUrl, page) {
  if (page.path === '/') return null
  const segments = page.path.split('/').filter(Boolean)
  const items = [{ name: 'Home', path: '/' }]
  if (segments.length > 1) {
    const parent = getPage(`/${segments[0]}`)
    if (parent) items.push({ name: parent.name, path: parent.path })
  }
  items.push({ name: page.name, path: page.path })
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  }
}

export function buildJsonLd(page, siteUrl, services) {
  const url = `${siteUrl}${page.path === '/' ? '/' : page.path}`
  const nodes = []

  if (page.schema === 'home') {
    nodes.push(organization(siteUrl))
    nodes.push({
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: SITE_NAME,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en-US',
    })
  }

  if (page.schema === 'service') {
    const service = services.find((entry) => entry.slug === page.serviceSlug)
    nodes.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service ? service.title : page.name,
      serviceType: 'Expertise capture for AI agents',
      description: service ? service.oneLine : page.description,
      url,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'US',
      audience: { '@type': 'BusinessAudience', name: 'Enterprise AI and operations teams' },
    })
  }

  if (page.schema === 'about') {
    nodes.push({
      '@type': 'AboutPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      mainEntity: {
        '@type': 'Person',
        name: FOUNDER,
        jobTitle: 'Founder',
        worksFor: { '@id': `${siteUrl}/#organization` },
        image: `${siteUrl}/og/about.jpg`,
      },
    })
  }

  if (page.schema === 'contact') {
    nodes.push({
      '@type': 'ContactPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      mainEntity: { '@id': `${siteUrl}/#organization` },
    })
  }

  if (page.schema === 'page') {
    nodes.push({
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
    })
  }

  const crumbs = breadcrumbs(siteUrl, page)
  if (crumbs) nodes.push(crumbs)

  return { '@context': 'https://schema.org', '@graph': nodes }
}
