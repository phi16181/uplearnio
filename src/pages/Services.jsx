import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import services from '../data/services.js'

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Three ways we work</h1>
          <p className="lead">
            All three are agent work. Capture is the core engagement; the other two make sure what
            you capture survives contact with how the work actually runs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Do</span>
            <h2>Pick the problem you have right now</h2>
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
            <span className="eyebrow">How They Fit</span>
            <h2>Most engagements start with capture</h2>
          </div>
          <ol className="run-steps">
            <li>
              <span className="run-step-number">01</span>
              <div>
                <h3>Capture the expertise</h3>
                <p>
                  One role or domain at a time. The output is a knowledge pack your agent platform
                  can load, plus the escalation rules and an evaluation set.
                </p>
              </div>
            </li>
            <li>
              <span className="run-step-number">02</span>
              <div>
                <h3>Check the agent against it</h3>
                <p>
                  Agent Evaluation turns confirmed expert cases into a test set and tells you where
                  the agent and your experts disagree, and why.
                </p>
              </div>
            </li>
            <li>
              <span className="run-step-number">03</span>
              <div>
                <h3>Design the work around it</h3>
                <p>
                  Human-AI Work Design decides which calls the agent owns, which stay with people,
                  and what someone needs on screen to override it.
                </p>
              </div>
            </li>
          </ol>
          <div className="section-cta">
            <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
          </div>
        </div>
      </section>
    </>
  )
}
