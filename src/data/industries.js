// Fields where expert judgment drives the outcome, experts are retiring, and
// agent pilots are already running. Each card names the judgment the agent is
// missing, in that industry's own terms.
const industries = [
  {
    name: 'Insurance',
    missing: 'Which claims look routine but aren\u2019t.',
    body: 'Claims and underwriting run on pattern recognition built over decades. A senior adjuster reads a file and knows which one will turn into litigation. The file itself does not say so.',
    roles: 'Claims adjusters, underwriters, special investigations',
  },
  {
    name: 'Field service and industrial equipment',
    missing: 'What a 25-year technician hears before the machine fails.',
    body: 'Diagnostic manuals describe faults that have already happened. Experienced technicians act on precursors that no sensor is watching and no document records.',
    roles: 'Field technicians, reliability engineers, dispatch',
  },
  {
    name: 'Utilities and energy',
    missing: 'When to override the outage model.',
    body: 'Operators know which conditions make the model optimistic and which substations behave unlike the rest of the network. Overriding the model correctly is expert judgment, and it is undocumented.',
    roles: 'Control room operators, outage planners, grid engineers',
  },
  {
    name: 'Healthcare operations',
    missing: 'Which prior authorizations need a human.',
    body: 'Most reviews are routine and automatable. The exceptions are recognizable to an experienced reviewer within seconds, and the criteria for that recognition exist nowhere in the policy.',
    roles: 'Utilization reviewers, revenue cycle, scheduling leads',
  },
  {
    name: 'Financial operations',
    missing: 'Which exception is a keying error, and which is the start of a problem.',
    body: 'Reconciliation and payment exceptions look alike on the screen. Experienced staff sort them by signals they have never had to explain to anyone.',
    roles: 'Reconciliation analysts, payments operations, controls',
  },
  {
    name: 'IT operations and security',
    missing: 'Which alerts the senior responder ignores, and the one they never ignore.',
    body: 'Alert triage is almost entirely tacit. The difference between a seasoned responder and a new one is which signals they act on, and that knowledge leaves with them.',
    roles: 'Incident responders, SOC analysts, SRE on-call',
  },
]

export default industries
