// Home hero art. Replaces the decorative node constellation, whose positions and
// links encoded nothing, with the headline's own claim drawn: the same decision
// made twice, once on data alone and once with captured expert judgment.
//
// Markup rather than an image, so it stays sharp at any size, costs no request
// and takes its colors from the brand tokens. The scenario is illustrative, but
// it deliberately names no expert and no case id: inventing provenance would
// undercut the one thing this business sells.
export default function JudgmentContrast() {
  return (
    <div className="jc">
      <article className="jc-card jc-card-bare">
        <header>
          <span className="jc-dot" aria-hidden="true" />
          <p className="jc-title">Data only</p>
        </header>
        <div className="jc-body">
          <p className="jc-verdict">Total loss</p>
          <p className="jc-note">Book value rule, applied correctly.</p>
          <p className="jc-flag">Right by the rule. Wrong about the car.</p>
        </div>
        <footer>
          <span className="jc-tag jc-tag-warn">No basis to judge</span>
        </footer>
      </article>

      <article className="jc-card jc-card-good">
        <header>
          <span className="jc-dot" aria-hidden="true" />
          <p className="jc-title">With judgment</p>
        </header>
        <div className="jc-body">
          <p className="jc-verdict">Repair</p>
          <p className="jc-note">Rail damage reads worse than it is on this model.</p>
          <p className="jc-cite">Confirmed by a senior adjuster.</p>
        </div>
        <footer>
          <span className="jc-tag jc-tag-ok">Traceable to the case</span>
        </footer>
      </article>
    </div>
  )
}
