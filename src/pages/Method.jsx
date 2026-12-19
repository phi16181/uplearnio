import { Link } from 'react-router-dom'
import MethodLoop from '../components/MethodLoop.jsx'
import ScreenshotFrame from '../components/ScreenshotFrame.jsx'
import METHOD_STEPS, { METHOD_CONTRASTS } from '../data/method.js'

export default function Method() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Uplearn.io Method</span>
          <h1>Capture, Confirm, Apply</h1>
          <p className="lead">
            Expert knowledge projects usually fail for one reason: they are built on interviews,
            and the experts cannot spare the time. We built the method around that constraint
            rather than ignoring it.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Shape Of It</span>
            <h2>Three steps that feed each other</h2>
          </div>
          <MethodLoop />
        </div>
      </section>

      {METHOD_STEPS.map((step, index) => (
        <section className={index % 2 === 1 ? 'section section-alt' : 'section'} key={step.key}>
          <div className="container">
            <div className={index % 2 === 1 ? 'split split-reverse' : 'split'}>
              <div>
                <span className="eyebrow">Step {step.numeral}</span>
                <h2>{step.title}</h2>
                <p className="method-kicker">{step.kicker}</p>
                <p className="lead">{step.summary}</p>
                <p>{step.detail}</p>
                <ul className="stack-list">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <ScreenshotFrame label={`${step.title} view`} />
            </div>
          </div>
        </section>
      ))}

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Difference</span>
            <h2>How this departs from conventional knowledge capture</h2>
          </div>
          <div className="contrast-table">
            <div className="contrast-head">
              <span>Conventional approach</span>
              <span>Uplearn.io</span>
            </div>
            {METHOD_CONTRASTS.map((row) => (
              <div className="contrast-row" key={row.uplearn}>
                <span className="contrast-old">{row.conventional}</span>
                <span className="contrast-new">{row.uplearn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>See it against your own work</h2>
          <p>
            A scoping call looks at one role, the record behind it, and what we would expect to be
            able to capture.
          </p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
