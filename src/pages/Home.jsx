import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import JudgmentContrast from '../components/JudgmentContrast.jsx'
import capturedDecisions from '../assets/captured-decisions.webp'
import ScreenshotFrame from '../components/ScreenshotFrame.jsx'
import services from '../data/services.js'
import METHOD_STEPS from '../data/method.js'
import industries from '../data/industries.js'
import { PROOF_STATS, MOAT } from '../data/research.js'

const DELIVERABLES = [
  {
    title: 'An expertise map',
    body: 'The decisions that matter in the role, who makes them well, and what they are actually reasoning about.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="5" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="5" cy="18.5" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="18.5" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="m6.6 6.9 3.2 3.4M17.4 6.9l-3.2 3.4M6.6 17.1l3.2-3.4M17.4 17.1l-3.2-3.4" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'An agent knowledge pack',
    body: 'Decision cases, cues, exceptions and vocabulary, structured so your agent platform can load them.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M4 7.5 12 4l8 3.5-8 3.5-8-3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m4 12 8 3.5L20 12M4 16.5 12 20l8-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'An evaluation test set',
    body: 'Real cases your experts confirmed, so you can answer whether the agent decides the way they do.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M9 11.5 11 13.5 15.5 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: 'Escalation rules',
    body: 'The boundary the agent does not cross on its own, drawn from where your experts stop and ask.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 4 3.5 19h17L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 10v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="16.5" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div>
            <span className="eyebrow">Expertise Capture for AI Agents</span>
            <h1>
              Your agents have your data. They don&rsquo;t have{' '}
              <span className="hero-accent">your judgment.</span>
            </h1>
            <p className="lead">
              The reasoning that makes your best adjuster, technician or responder good at the
              job was never written down. We capture it and turn it into knowledge your agents
              can use, without putting your experts through weeks of interviews.
            </p>
            <div className="hero-cta">
              <Link to="/expertise-capture" className="btn btn-primary">
                See How Capture Works
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Book a Scoping Call
              </Link>
            </div>
            <div className="hero-stats">
              <span><i className="check-dot" />No interview marathons</span>
              <span><i className="check-dot" />Nothing used until an expert confirms it</span>
              <span><i className="check-dot" />Every item traceable to a case</span>
            </div>
          </div>
          <div className="hero-art">
            <JudgmentContrast />
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <div className="grid-3 proof-row">
            {PROOF_STATS.map((stat) => (
              <div className="proof-stat" key={stat.figure}>
                <b>{stat.figure}</b>
                <p>{stat.statement}</p>
                {stat.url ? (
                  <a href={stat.url} target="_blank" rel="noreferrer">{stat.source}</a>
                ) : (
                  <span className="proof-source">{stat.source}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">The Problem</span>
              <h2>Agents fail on the cases experts find easy</h2>
              <p className="lead">
                A good agent handles the routine work. Then a file arrives that looks ordinary
                and isn&rsquo;t, and the agent treats it as ordinary, because nothing in
                its context says otherwise.
              </p>
              <p>
                Your documentation records the rule. Your senior people work from the exception.
                They know which claim will turn into litigation, which alert the night shift
                should never ignore, and when the model is being optimistic. Ask them how, and
                they describe the policy they were taught, not the cue they actually used. That
                gap is the one your agent inherits.
              </p>
              <p>
                It is also the gap that closes permanently when they retire.
              </p>
            </div>
            <ul className="gap-list">
              <li><b>In your documents</b><span>The written rule, the official taxonomy, last year&rsquo;s process map</span></li>
              <li><b>In your data</b><span>What was decided, rarely why, and almost never what was nearly decided instead</span></li>
              <li><b>In your experts&rsquo; heads</b><span>The cue, the exception, the escalation instinct, the mistake they stopped making in year three</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Uplearn.io Method</span>
            <h2>Capture, Confirm, Apply</h2>
            <p>
              Three steps. Only one of them asks anything of your experts, and it asks them to
              correct a draft rather than deliver a lecture.
            </p>
          </div>
          <div className="grid-3">
            {METHOD_STEPS.map((step) => (
              <div className="method-card" key={step.key}>
                <span className="method-numeral">{step.numeral}</span>
                <h3>{step.title}</h3>
                <p className="method-kicker">{step.kicker}</p>
                <p>{step.summary}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/method" className="btn btn-outline">
              The Method in Detail
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split-reverse">
            <div>
              <span className="eyebrow">What Makes It Different</span>
              <h2>We don&rsquo;t interview your experts into the ground</h2>
              <p className="lead">
                Traditional knowledge capture books your most valuable people into weeks of
                interviews. It is why these projects stall: the people whose knowledge you most
                need are the people who can least afford the time.
              </p>
              <p>
                We use our experience capture platform, which reads the record your experts have
                already produced: the threads where a hard call was argued out, the
                escalation that became a decision, the post-incident review. It drafts what the
                record says they know. Then your experts spend short sessions confirming or
                correcting those drafts, on their own schedule, and nothing enters the knowledge
                base until one of them signs off on it.
              </p>
              <p>
                Correcting a nearly-right account of your own reasoning is a far easier task than
                explaining that reasoning cold, and it surfaces more.
              </p>
            </div>
            <ScreenshotFrame
              src={capturedDecisions}
              label="Captured decisions in use"
              alt="A project view in our experience capture platform, comparing a live project's decisions against sixteen completed projects. It flags that the vendor was selected directly, where the projects with the best outcomes selected via benchmark, and charts the paths similar projects took through each phase."
              caption="Decisions captured from completed work, set against the choices a live project is making."
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What You Get</span>
            <h2>Deliverables your team owns</h2>
            <p>
              Not a report. The knowledge itself, structured for your platform, with the means to
              check it and keep it current.
            </p>
          </div>
          <div className="grid-4">
            {DELIVERABLES.map((item) => (
              <FeatureCard key={item.title} icon={item.icon} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Services</span>
            <h2>Three ways we work</h2>
            <p>
              Capture is the core. The other two make sure what you capture actually changes how
              the work runs.
            </p>
          </div>
          <div className="grid-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Industries</span>
            <h2>Where the missing judgment costs the most</h2>
            <p>
              Fields where experience drives the outcome, the experienced are retiring, and agent
              pilots are already running.
            </p>
          </div>
          <div className="grid-3">
            {industries.map((industry) => (
              <div className="industry-card" key={industry.name}>
                <h3>{industry.name}</h3>
                <p className="industry-missing">{industry.missing}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/industries" className="btn btn-outline">
              Industry Detail
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why Uplearn.io</span>
            <h2>Why this is hard to copy</h2>
          </div>
          <div className="grid-4">
            {MOAT.map((pillar) => (
              <div className="moat-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/why-uplearn" className="btn btn-outline">
              Compare the Alternatives
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Which role would hurt most to lose?</h2>
          <p>
            Start there. A scoping call works out which decisions matter, which experts make them
            well, and whether capture is worth doing at all for that role.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Book a Scoping Call
          </Link>
        </div>
      </section>
    </>
  )
}
