// Proof points used on the home page and Why Uplearn.io. Every figure carries its
// source; nothing goes on the site without one. The Deloitte retirement figures
// from the spec are deliberately absent: they reach us second-hand through a
// vendor blog, and a homepage claim needs the original report.

// The three-stat band. Short enough to scan, each one linked.
export const PROOF_STATS = [
  {
    figure: '40%+',
    statement: 'of agentic AI projects will be canceled by the end of 2027',
    source: 'Gartner, June 2025',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
  },
  {
    figure: '95%',
    statement: 'of organizations saw no business return from their generative AI pilots',
    source: 'MIT NANDA, 2025',
    url: 'https://campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx?p=1',
  },
  {
    figure: '35%',
    statement: 'is how often agents complete multi-step workflows, against 60% for simple tasks',
    source: 'Carnegie Mellon, via Workday',
    url: 'https://www.workday.com/en-us/perspectives/ai/2026/02/context-adds-ai-agent-value.html',
  },
]

// The longer evidence sections on Why Uplearn.io.
export const RESEARCH_SECTIONS = [
  {
    title: 'Agents are failing, and missing context is a main reason',
    findings: [
      {
        claim: 'Over 40% of agentic AI projects will be canceled by the end of 2027, because of rising costs, unclear business value or inadequate risk controls.',
        source: 'Gartner, June 2025',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
      },
      {
        claim: '95% of organizations saw no business return from their generative AI pilots. The core barrier was a learning gap: most systems do not retain feedback, adapt to context, or improve over time.',
        source: 'MIT NANDA report, via Campus Technology',
        url: 'https://campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx?p=1',
      },
      {
        claim: 'Agents are only as effective as the context they receive. Knowledge is scattered across documents, systems and employee expertise, and data describes reality without explaining it.',
        source: 'Forrester, October 2026',
        url: 'https://www.forrester.com/blogs/context-engineering-and-contextops-the-missing-foundation-for-scaling-agentic-ai/',
      },
      {
        claim: 'Agents succeed at about 60% of simple tasks but only about 35% of multi-step workflows, often because context is missing. About 40% of AI\u2019s promised productivity is lost to fixing its mistakes.',
        source: 'Carnegie Mellon research cited by Workday, 2026',
        url: 'https://www.workday.com/en-us/perspectives/ai/2026/02/context-adds-ai-agent-value.html',
      },
    ],
  },
  {
    title: 'Agents are spreading fast anyway',
    findings: [
      {
        claim: '40% of large organizations now report scaling AI agents, up from 27% a year earlier.',
        source: 'McKinsey, The State of AI in 2026',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
      },
      {
        claim: 'Nearly three-quarters of AI high performers have redesigned workflows around AI, compared with about one-quarter of other companies.',
        source: 'McKinsey, August 2026',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
      },
      {
        claim: 'At least 15% of day-to-day work decisions will be made autonomously by agentic AI by 2028, up from 0% in 2024.',
        source: 'Gartner, June 2025',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
      },
    ],
  },
  {
    title: 'The gap nobody fills',
    findings: [
      {
        claim: 'Context-layer vendors mostly infer knowledge automatically from data: SQL, dashboards, query history and documents.',
        source: 'Atlan',
        url: 'https://atlan.com/know/ai-agent/data-for-ai/tacit-knowledge-capture-for-ai-agents/',
      },
      {
        claim: 'Knowledge management firms structure the documents an organization already has.',
        source: 'Earley Information Science',
        url: 'https://www.earley.com/ai-readiness/knowledge-engineering-for-ai-systems',
      },
      {
        claim: 'Big consultancies build the data and context platforms underneath.',
        source: null,
        url: null,
      },
      {
        claim: 'Almost no one draws the knowledge out of the experts themselves, even though that is where judgment lives.',
        source: null,
        url: null,
      },
    ],
  },
]

// Why Uplearn.io comparison. The "trains people too" row from the spec is gone
// with the training half of the offer.
export const COMPARISON = {
  columns: ['Context and data vendors', 'Big consultancies', 'Knowledge management firms', 'Uplearn.io'],
  rows: [
    {
      label: 'Source of knowledge',
      values: ['Data, documents, logs', 'Data, documents, workshops', 'Documents', 'Experts themselves, plus their everyday work'],
    },
    {
      label: 'Expert time needed',
      values: ['Low, but misses judgment', 'High, workshop-driven', 'Medium', 'Low. Minutes of review, no interviews'],
    },
    {
      label: 'Agent-ready output',
      values: ['Yes', 'Yes', 'Partial', 'Yes, plus evaluation test sets'],
    },
    {
      label: 'Traceable to a named expert',
      values: ['Rarely', 'Rarely', 'Sometimes', 'Always'],
    },
  ],
}

// The moat. Four pillars: the spec's "one capture, two outputs" went with the
// training half of the offer.
export const MOAT = [
  {
    title: 'Elicitation is a craft, not a feature',
    body: 'Getting an expert to explain how they decide, rather than what the manual says, takes structured methods: critical-decision interviews, case walkthroughs, and the question "tell me about the time it went wrong." We have practiced this for two decades in workforce development and instructional design.',
  },
  {
    title: 'Case-based roots',
    body: 'Experts hold and pass on knowledge as cases. Our method comes from Roger Schank\u2019s case-based reasoning tradition, where our founder worked for 10 years. Cases are also the format agents learn best from: worked examples, edge cases and counterexamples.',
  },
  {
    title: 'No interview marathons',
    body: 'Our experience capture platform reads where your experts already work and drafts what they know. Experts confirm or correct each draft in seconds, and answer short questions only about the gaps. This removes the single biggest obstacle to capturing expertise: expert time.',
  },
  {
    title: 'Traceable',
    body: 'Every rule and case an agent uses traces back to a named expert\u2019s confirmation. That matters for governance, and it matters when an auditor asks why the agent did what it did.',
  },
]
