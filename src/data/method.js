// The Uplearn Method: Capture, Confirm, Apply.
//
// The whole argument rests on one thing being true: experts never have to sit
// through interview marathons. Capture is automated and reads work that has
// already happened; experts are only ever asked to confirm.
const METHOD_STEPS = [
  {
    key: 'capture',
    numeral: '01',
    title: 'Capture',
    kicker: 'Automated, from work that already happened',
    summary:
      'An experience capture platform reads the record your experts have already produced: the threads where a hard call was argued out, the escalation that turned into a decision, the handover notes, the post-incident reviews.',
    detail:
      'Nothing is staged for us. We do not book your senior people into weeks of interviews, because the reasoning we are after is already in the work, and interviews are the slowest and least reliable way to get at it. People are poor narrators of their own expertise: asked to explain how they decide, they describe the rule they were taught, not the cue they actually used.',
    points: [
      'Reads the systems where the work lives \u2014 Teams, Slack, Outlook, Jira, meeting transcripts',
      'Finds the decisions, the arguments, the reversals and the near-misses',
      'Costs your experts nothing in this step',
    ],
  },
  {
    key: 'confirm',
    numeral: '02',
    title: 'Confirm',
    kicker: 'Experts correct drafts instead of giving lectures',
    summary:
      'We draft what the record says your experts know, then put each draft in front of them. They confirm it, correct it, or tell us the draft has the wrong idea entirely. Short sessions, on their schedule.',
    detail:
      'Correcting a draft is a fundamentally easier task than producing an explanation from nothing, and it surfaces things a direct question never would \u2014 an expert reading a nearly-right account of their own reasoning will tell you precisely what is wrong with it. Where drafts leave real gaps we ask short, targeted questions, and reserve a small number of live sessions for the hardest cases.',
    points: [
      'Nothing enters the knowledge base until a named expert has confirmed it',
      'Targeted questions only where the drafts fall short',
      'Every item keeps a trace back to the case and the person it came from',
    ],
  },
  {
    key: 'apply',
    numeral: '03',
    title: 'Apply',
    kicker: 'Packaged for your agents, with the tests to check them',
    summary:
      'Confirmed knowledge is structured and exported for your agent platform: decision cases, cues, exceptions, escalation rules, and the vocabulary your experts actually use.',
    detail:
      'Alongside the knowledge pack we build the evaluation set that answers the question your team cannot otherwise answer \u2014 does the agent decide the way our experts decide? The escalation rules draw the line the agent is not allowed to cross on its own. Your team keeps all of it, and the means to refresh it as the work changes.',
    points: [
      'An agent knowledge pack your platform can load',
      'An evaluation test set built from confirmed expert cases',
      'Escalation rules that keep the hard calls with people',
    ],
  },
]

export const METHOD_CONTRASTS = [
  {
    conventional: 'Weeks of expert interviews',
    uplearn: 'Automated capture from work that already happened',
  },
  {
    conventional: 'Experts asked to explain how they decide',
    uplearn: 'Experts asked to correct a draft of how they decided',
  },
  {
    conventional: 'A document nobody opens again',
    uplearn: 'A knowledge pack an agent loads, and a test set that checks it',
  },
  {
    conventional: 'Trust the output because the vendor says so',
    uplearn: 'Every item traces to a case and the expert who confirmed it',
  },
]

export default METHOD_STEPS
