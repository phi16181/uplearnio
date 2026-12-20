import { Link } from 'react-router-dom'
import ScreenshotFrame from '../components/ScreenshotFrame.jsx'
import decisionCase from '../assets/decision-case.webp'
import { getCoreService } from '../data/services.js'

const service = getCoreService()

export default function ExpertiseCapture() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Core Service</span>
          <h1>Expertise Capture for AI Agents</h1>
          <p className="lead">{service.tagline}</p>
          <div className="hero-cta">
            <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
            <Link to="/method" className="btn btn-ghost">See the Method</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">The Problem</span>
              <h2>What your agent is missing</h2>
              <p>{service.problem}</p>
              <p>
                Retrieval over your documents does not fix this, because the documents describe
                the rule and your experts work from the exception. Fine-tuning on your tickets
                does not fix it either: the ticket records what was decided, not the cue that made
                an experienced person look twice.
              </p>
            </div>
            <ScreenshotFrame
              src={decisionCase}
              label="Captured decision case"
              alt="A captured decision case in the experience capture platform. It records the situation (a repair estimate at 71% of actual cash value, against a rule that totals a vehicle above 70%), the three options weighed, the choice to repair, the adjuster's reasoning for why the threshold does not apply to this damage, and the outcome. It is marked confirmed by the expert and included in a knowledge pack."
              caption="A decision case: situation, options, choice, reasoning, outcome."
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Capture</span>
            <h2>The parts that were never written down</h2>
          </div>
          <div className="grid-3">
            {service.whatWeCapture.map((item) => (
              <div className="capture-item" key={item}>
                <i className="check-dot" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">How It Runs</span>
            <h2>Six steps, and your experts are only in two of them</h2>
            <p>
              Capture happens against work that already exists. Your experts are asked to confirm,
              not to narrate.
            </p>
          </div>
          <ol className="run-steps">
            {service.howItRuns.map((step, index) => (
              <li key={step.title}>
                <span className="run-step-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="split split-reverse">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2>The work, in order</h2>
              <ul className="stack-list">
                {service.whatWeDo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3>What you get</h3>
              <ul className="included-list">
                {service.whatYouGet.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Good Candidates</span>
            <h2>Roles where this pays for itself first</h2>
            <p>
              High-judgment work, a thin bench of people who do it well, and an agent programme
              already underway.
            </p>
          </div>
          <div className="audience-list">
            {service.goodCandidates.map((role) => (
              <div className="audience-item" key={role}>
                <i className="check-dot" />
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Start with one role</h2>
          <p>
            Pick the role whose retirement would hurt most. We will tell you on a scoping call
            whether there is enough of a record to capture from, and what we would go after first.
          </p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
