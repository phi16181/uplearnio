// The process diagram for the Method page: Capture, Confirm, Apply drawn as a
// cycle rather than a line, because the argument is that the pack stays current
// without a second round of interviews.
//
// Inline SVG rather than an exported image so it stays sharp at any size, costs
// no extra request, and takes its colors from the section it sits in. Colors
// come from CSS custom properties defined on .method-loop in index.css, with a
// dark-section override, so this file carries no literal values.
export default function MethodLoop() {
  return (
    <figure className="method-loop">
      <div className="method-loop-scroll">
        <svg
          viewBox="0 0 620 416"
          role="img"
          aria-label="A four stage cycle. Work happens and hard calls get argued out. That record is read and confirmed by experts. It is packaged into a knowledge pack and an evaluation test set. Agents decide with it inside the escalation rules. The new calls and exceptions they produce become more work, returning to the start."
        >
          <defs>
            <marker
              id="ml-head"
              viewBox="0 0 8 6"
              refX="7.5"
              refY="3"
              markerWidth="8"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <polygon className="ml-head" points="0,0 8,3 0,6" />
            </marker>
            <marker
              id="ml-head-a"
              viewBox="0 0 8 6"
              refX="7.5"
              refY="3"
              markerWidth="8"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <polygon className="ml-head-a" points="0,0 8,3 0,6" />
            </marker>
          </defs>

          <path className="ml-flow" d="M 410 82 Q 478 96 496 176" markerEnd="url(#ml-head)" />
          <path className="ml-flow" d="M 496 264 Q 478 344 410 358" markerEnd="url(#ml-head)" />
          <path className="ml-flow-a" d="M 210 358 Q 142 344 124 264" markerEnd="url(#ml-head-a)" />
          <path className="ml-flow" d="M 124 176 Q 142 96 210 82" markerEnd="url(#ml-head)" />

          <text className="ml-l" x="488" y="134">read, then</text>
          <text className="ml-l" x="488" y="149">confirmed</text>
          <text className="ml-l" x="488" y="312">packaged</text>
          <text className="ml-l" x="488" y="327">for agents</text>
          <text className="ml-la" x="126" y="312" textAnchor="end">loaded, and</text>
          <text className="ml-la" x="126" y="327" textAnchor="end">tested</text>
          <text className="ml-l" x="126" y="134" textAnchor="end">new calls, new</text>
          <text className="ml-l" x="126" y="149" textAnchor="end">exceptions</text>

          <rect className="ml-box-2" x="210" y="40" width="200" height="66" rx="11" />
          <text className="ml-t" x="310" y="68" textAnchor="middle">Work happens</text>
          <text className="ml-s" x="310" y="88" textAnchor="middle">hard calls, argued out</text>

          <rect className="ml-box" x="420" y="180" width="184" height="80" rx="11" />
          <text className="ml-t" x="512" y="208" textAnchor="middle">Capture</text>
          <text className="ml-t" x="512" y="226" textAnchor="middle">and confirm</text>
          <text className="ml-s" x="512" y="246" textAnchor="middle">experts correct drafts</text>

          <rect className="ml-box-a" x="210" y="334" width="200" height="66" rx="11" />
          <text className="ml-t" x="310" y="362" textAnchor="middle">Pack and test set</text>
          <text className="ml-s" x="310" y="382" textAnchor="middle">confirmed, traceable</text>

          <rect className="ml-box" x="16" y="180" width="184" height="80" rx="11" />
          <text className="ml-t" x="108" y="208" textAnchor="middle">Agents decide</text>
          <text className="ml-s" x="108" y="228" textAnchor="middle">on your platform,</text>
          <text className="ml-s" x="108" y="246" textAnchor="middle">inside the escalation rules</text>

          <text className="ml-e" x="310" y="200" textAnchor="middle">STAYS CURRENT</text>
          <text className="ml-s" x="310" y="222" textAnchor="middle">Re-run capture when the</text>
          <text className="ml-s" x="310" y="240" textAnchor="middle">work changes. No second</text>
          <text className="ml-s" x="310" y="258" textAnchor="middle">round of interviews.</text>

        </svg>
      </div>
      <figcaption>
        The method runs as a loop, not a one-off extraction. Capture reads the work again when the
        work changes, so the pack and the test set stay current without booking your experts into
        another round of interviews. Your team owns all of it.
      </figcaption>
    </figure>
  )
}
