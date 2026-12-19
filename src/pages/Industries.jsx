import { Link } from 'react-router-dom'
import industries from '../data/industries.js'

export default function Industries() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Industries</span>
          <h1>Where the missing judgment costs the most</h1>
          <p className="lead">
            We work where three things are true at once: expert judgment drives the outcome, the
            people who have it are retiring, and agents are already being deployed into the work.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {industries.map((industry) => (
              <article className="industry-detail" key={industry.name}>
                <h2>{industry.name}</h2>
                <p className="industry-missing">{industry.missing}</p>
                <p>{industry.body}</p>
                <p className="industry-roles"><b>Roles we capture from:</b> {industry.roles}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Not On The List</span>
              <h2>The test isn&rsquo;t the industry</h2>
              <p>
                It is whether a new hire in the role takes years to become good at it, and whether
                the people who are good at it struggle to explain why. If both are true, there is
                tacit judgment to capture, whatever the sector says on the org chart.
              </p>
              <p>
                The other half of the test is practical: is there a record to capture from? Threads
                where hard calls were argued out, escalations, handovers, post-incident reviews. If
                the reasoning only ever happened out loud in a room, we will tell you that on the
                call rather than three weeks in.
              </p>
            </div>
            <div className="panel">
              <h3>Worth a conversation if</h3>
              <ul className="included-list">
                <li>A capable new hire still takes years to reach competence</li>
                <li>Your best people cannot fully explain how they decide</li>
                <li>Several of them retire within a few years</li>
                <li>An agent is already running in that workflow, or is about to</li>
                <li>The cost of the agent getting it wrong is real</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Tell us the role</h2>
          <p>Not the industry. The role, and what happens when the person who does it best leaves.</p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
