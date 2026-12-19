import { Link } from 'react-router-dom'
import { COMPARISON, MOAT, RESEARCH_SECTIONS } from '../data/research.js'

export default function WhyUplearn() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Why Uplearn.io</span>
          <h1>Everyone is building agents. Almost nobody is filling them.</h1>
          <p className="lead">
            Platform vendors give you the runtime. Consultancies give you the strategy. Neither
            one gets the reasoning out of your experts&rsquo; heads and into a form an agent can
            use, because that is a different craft.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Alternatives</span>
            <h2>What the other options actually do</h2>
          </div>
          <div className="compare-table" role="table">
            <div className="compare-row compare-head" role="row">
              <span role="columnheader" />
              {COMPARISON.columns.map((column) => (
                <span role="columnheader" key={column}>{column}</span>
              ))}
            </div>
            {COMPARISON.rows.map((row) => (
              <div className="compare-row" role="row" key={row.label}>
                <span className="compare-label" role="rowheader">{row.label}</span>
                {row.values.map((value, index) => (
                  <span role="cell" key={`${row.label}-${COMPARISON.columns[index]}`}>{value}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What Makes It Defensible</span>
            <h2>Why this is hard to copy</h2>
          </div>
          <div className="grid-2">
            {MOAT.map((pillar) => (
              <div className="reason-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Evidence</span>
            <h2>What the research says</h2>
            <p>Sources are linked. Read them rather than taking our summary for it.</p>
          </div>
          {RESEARCH_SECTIONS.map((section) => (
            <div className="research-block" key={section.title}>
              <h3>{section.title}</h3>
              <ul className="research-list">
                {section.findings.map((finding) => (
                  <li key={finding.claim}>
                    <span>{finding.claim}</span>
                    {finding.url ? (
                      <a href={finding.url} target="_blank" rel="noreferrer">{finding.source}</a>
                    ) : finding.source ? (
                      <span className="research-source">{finding.source}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Test it on one role</h2>
          <p>
            The fastest way to judge whether this is real is to pick a role and see what comes back
            out of the record behind it.
          </p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
