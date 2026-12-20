// Three services, all of them agent work. The spec's Story-Centered Training
// and AI-Era Course Redesign are gone: the offer is capturing expert judgment
// and putting it into agents, and nothing else.
//
// No engagement states a duration anywhere on this site, and the spec's price
// guidance is internal, and neither belongs in shipped copy.

const services = [
  {
    slug: 'expertise-to-agent',
    // The core service has the long-form page at its own top-level URL.
    path: '/expertise-capture',
    core: true,
    title: 'Expertise-to-Agent',
    navTitle: 'Expertise Capture',
    gradient: 'linear-gradient(135deg,#0ea5e9,#0369a1)',
    oneLine: 'Capture one role\u2019s expertise and package it for your agents.',
    tagline: 'Agents fail on what your experts never wrote down. We capture it.',
    problem:
      'Your agent has the policy documents, the ticket history and the database. What it does not have is the thing your best people carry in their heads: the cue that says this one is not routine, the exception that breaks the written rule, and the moment to stop and hand the decision to a person. That knowledge was never written down, and it leaves when they do.',
    whatWeDo: [
      'Pick the decisions that actually matter and the experts who make them well.',
      'Read the work already happening, rather than booking your experts into interviews.',
      'Draft what they know and put each draft in front of them to confirm or correct.',
      'Ask short, targeted questions only where the drafts leave gaps.',
      'Package the confirmed knowledge for your agent platform, with the test cases to check it.',
    ],
    whatWeCapture: [
      'Decision cases: the situation, the options, the choice, the reasoning, the outcome',
      'Cues and warning signs that something is not what it appears to be',
      'Rules of thumb, and the exceptions that break them',
      'The mistakes novices reliably make',
      'Escalation boundaries: where the decision stops being the agent\u2019s to make',
      'The vocabulary experts actually use, as opposed to the official terms',
    ],
    howItRuns: [
      {
        title: 'Scope',
        body: 'Pick the decisions that matter, the experts who make them, and the agent or workflow the knowledge will feed.',
      },
      {
        title: 'Connect',
        body: 'Our experience capture platform reads the relevant history where the work already lives: Teams, Slack, Outlook, Jira, meeting transcripts.',
      },
      {
        title: 'Draft and confirm',
        body: 'Experts review drafted decisions, cues and exceptions in short sessions, on their own schedule. Nothing is used until a person confirms it.',
      },
      {
        title: 'Fill the gaps',
        body: 'Targeted two-minute questions close what the drafts missed, with a few live sessions reserved for the hardest cases.',
      },
      {
        title: 'Package',
        body: 'Export to your agent platform and build the evaluation set that checks the agent against your experts.',
      },
      {
        title: 'Hand off',
        body: 'Your team keeps the knowledge base and the means to refresh it as the work changes.',
      },
    ],
    whatYouGet: [
      'An expertise map for the role or domain in scope',
      'An agent knowledge pack your platform can load',
      'An evaluation test set built from confirmed expert cases',
      'Escalation rules that keep the hard calls with people',
      'A coverage report showing what was captured and what remains',
    ],
    goodCandidates: [
      'Senior claims adjusters',
      'Underwriters',
      'Field service technicians',
      'IT incident responders',
      'Operations planners',
      'Compliance reviewers',
    ],
  },
  {
    slug: 'agent-evaluation',
    path: '/services/agent-evaluation',
    core: false,
    title: 'Agent Evaluation',
    navTitle: 'Agent Evaluation',
    gradient: 'linear-gradient(135deg,#6366f1,#4338ca)',
    oneLine: 'Test sets built from expert cases that show whether your agent decides like your experts.',
    tagline: 'Generic benchmarks tell you the model is capable. They do not tell you whether your agent is right about your work.',
    problem:
      'Most teams ship an agent with no way to answer the only question that matters: does it decide the way our best people decide? A public benchmark will not tell you. Neither will a demo on happy-path cases. The answer usually arrives later, through a complaint, a rework queue or an auditor.',
    whatWeDo: [
      'Build an evaluation set from real decision cases your experts have confirmed, including the ones that went wrong.',
      'Score the agent against expert judgment rather than a generic rubric.',
      'Find where it diverges, and characterize why: a missing cue, a misread exception, an escalation it should have made.',
      'Set up a refresh process so the test set keeps pace as the work changes.',
    ],
    whatYouGet: [
      'An evaluation test set drawn from confirmed expert cases',
      'A scored baseline showing where the agent agrees with your experts and where it does not',
      'A divergence report naming the decision types that need work',
      'A refresh process your own team can run',
    ],
  },
  {
    slug: 'human-ai-work-design',
    path: '/services/human-ai-work-design',
    core: false,
    title: 'Human-AI Work Design',
    navTitle: 'Human-AI Work Design',
    gradient: 'linear-gradient(135deg,#14b8a6,#0f766e)',
    oneLine: 'Decide what the agent does, what the human owns, where the handoffs happen, and what people need to see to trust or override it.',
    tagline: 'Agents get deployed into workflows designed for people, and then nobody trusts them.',
    problem:
      'The failure is rarely the model. It is that nobody decided which calls belong to the agent, which belong to a person, what happens at the boundary, and what someone needs on screen to overrule it. Without those decisions the agent is either ignored or over-trusted, and both are expensive.',
    whatWeDo: [
      'Map the decision flow as it runs today, including the informal steps.',
      'Draw the boundary between agent and human using the escalation rules captured from your experts.',
      'Design the handoffs, and the information a person needs at each one to act on them.',
      'Define override paths, and what gets recorded when someone uses them.',
    ],
    whatYouGet: [
      'A work design naming agent-owned, human-owned and shared decisions',
      'Escalation and override rules tied to confirmed expert judgment',
      'Handoff specifications, including what the human sees at each one',
      'An oversight plan covering what is surfaced and what is logged',
    ],
  },
]

export const CORE_SERVICE_PATH = '/expertise-capture'

export default services

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug)
}

export function getCoreService() {
  return services.find((service) => service.core)
}
