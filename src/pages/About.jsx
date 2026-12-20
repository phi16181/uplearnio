import { Link } from 'react-router-dom'
import founderPhoto from '../assets/founder.jpg'

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>We got here from the other direction</h1>
          <p className="lead">
            Most people arriving at agent knowledge come from software. We came from twenty years
            of asking experts how they actually decide, which turns out to be the hard part.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Why This Company</span>
              <h2>The bottleneck moved</h2>
              <p>
                For two decades the problem was getting expert reasoning into a form a person could
                learn from. That meant sitting with experts, finding the cue behind the rule, and
                working out which of their explanations was the real one. It is painstaking work,
                and most of what people believe about their own expertise turns out to be wrong.
              </p>
              <p>
                Then agents arrived and needed exactly the same thing, in a different wrapper. The
                models are capable. The platforms are usable. What nobody has is the tacit
                reasoning, because it was never written down and the methods for getting at it live
                in cognitive science, not in software.
              </p>
              <p>
                So that is the whole company: get the judgment out of your experts&rsquo; heads,
                and put it where your agents can reach it.
              </p>
            </div>
            <div className="founder-card">
              <img className="founder-photo" src={founderPhoto} alt="Benjamin Manning" width="560" height="560" />
              <h3>Benjamin Manning</h3>
              <p className="founder-role">Founder</p>
              <p className="founder-blurb">
                Engineer, operator and learning scientist. Every engagement is led by him.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Background</span>
            <h2>Three things that had to overlap</h2>
            <p>
              Expertise capture for agents sits at an awkward intersection. It needs someone who
              has done the elicitation, built the systems, and run the operation.
            </p>
          </div>
          <div className="grid-3">
            <div className="feature-card">
              <h3>Knowledge elicitation</h3>
              <p>
                Twenty years applying learning science to pull expert reasoning out of practitioners
                and into a usable form, with instructor affiliation at Georgia Tech and teaching
                experience across three Research I universities. The craft of getting at what
                someone knows but cannot articulate is the part that does not transfer from
                software.
              </p>
            </div>
            <div className="feature-card">
              <h3>Systems engineering</h3>
              <p>
                Three engineering degrees and thirty years as a practicing software and systems
                engineer. Packaging knowledge so an agent platform can actually load it, and
                building evaluation sets that mean something, is engineering work.
              </p>
            </div>
            <div className="feature-card">
              <h3>Having run the operation</h3>
              <p>
                Leadership across planning, sourcing, execution and logistics. Knowing which
                decisions in an operation carry real risk, and which ones only look like they
                do, comes from having owned the metrics, not from a maturity model.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split-reverse">
            <div>
              <span className="eyebrow">How We Work</span>
              <h2>Small, specific, and done with you</h2>
              <p>
                Engagements are scoped to one role or domain at a time, because that is the unit at
                which expertise is actually coherent. Trying to capture an entire function at once
                produces a taxonomy, not knowledge.
              </p>
              <p>
                We do not sell a platform and we do not resell anyone else&rsquo;s. We use our own
                experience capture platform to do the automated part of the work, and what you keep
                at the end is the knowledge, the evaluation set and the rules, in formats
                your team can take anywhere.
              </p>
              <p>
                And we will tell you when the answer is no. If there is no record to capture from,
                or the decisions in scope turn out to be genuinely proceduralized, that is worth
                finding out on a call rather than three weeks into an engagement.
              </p>
            </div>
            <div className="panel">
              <h3>What we don&rsquo;t do</h3>
              <ul className="included-list">
                <li>Sell or resell an agent platform</li>
                <li>Run generic AI training programmes</li>
                <li>Produce a strategy deck and leave</li>
                <li>Interview your experts for weeks</li>
                <li>Put anything in a knowledge pack that an expert has not confirmed</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Start with one role</h2>
          <p>A scoping call is the fastest way to find out whether there is anything here for you.</p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
