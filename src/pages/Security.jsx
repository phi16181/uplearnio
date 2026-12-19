import { Link } from 'react-router-dom'

const PRINCIPLES = [
  {
    title: 'You scope the sources',
    body: 'Capture runs against the systems and the date ranges you nominate, for the roles you nominate. Nothing outside that scope is read.',
  },
  {
    title: 'Experts confirm before anything is used',
    body: 'A draft is not knowledge. Nothing enters the knowledge pack until a named expert has reviewed it and confirmed or corrected it.',
  },
  {
    title: 'Every item is traceable',
    body: 'Each captured decision, cue and exception keeps a trace back to the case it came from and the person who confirmed it. You can audit any line of it.',
  },
  {
    title: 'You own the output',
    body: 'The expertise map, the knowledge pack, the evaluation set and the escalation rules are yours, in portable formats, with the means to refresh them.',
  },
  {
    title: 'Least access, for the shortest time',
    body: 'We ask for the narrowest access that makes capture possible, and for only as long as the engagement needs it.',
  },
  {
    title: 'Your people know it is happening',
    body: 'Capture works better when experts know what is being drafted and why. We will not run it as a surveillance exercise, and it would not work if we did.',
  },
]

export default function Security() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Security &amp; Data</span>
          <h1>How we handle your experts&rsquo; work</h1>
          <p className="lead">
            Capture reads the record of real decisions, which means it touches real conversations.
            These are the commitments that govern how.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Commitments</span>
            <h2>Six things that hold on every engagement</h2>
          </div>
          <div className="grid-2">
            {PRINCIPLES.map((item) => (
              <div className="reason-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Due Diligence</span>
              <h2>Bring your security team to the scoping call</h2>
              <p>
                Most questions we are asked are specific: where data is processed, what is retained
                and for how long, who has access, what happens at the end of an engagement, and how
                this sits with your existing agreements and your works council or employee
                notification obligations.
              </p>
              <p>
                Those answers depend on which systems are in scope and on the arrangement we agree
                with you, so we give them in writing for your engagement rather than as a generic
                statement here. Ask early; it is a faster conversation than most people expect.
              </p>
            </div>
            <div className="panel">
              <h3>Questions worth asking us</h3>
              <ul className="included-list">
                <li>Where is content processed, and by what?</li>
                <li>What is retained, and for how long?</li>
                <li>Who on your side and ours can see what?</li>
                <li>What is deleted at the end of the engagement?</li>
                <li>How are the experts told what is happening?</li>
                <li>What do we need from your legal and works council?</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Ask the hard version of the question</h2>
          <p>We would rather answer it before an engagement than halfway through one.</p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
