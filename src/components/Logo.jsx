// The Lineage mark: one source at the top, passed down to the people and
// systems that come after.
//
// The outline is `currentColor`, so the mark takes the text colour of whatever
// sits around it and works on a dark or a light ground with no second file.
// Only the accent is fixed, and it shifts one step deeper on light grounds so
// it keeps its contrast there (see --logo-accent in index.css).
export function LogoMark({ size = 34, title }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <circle cx="20" cy="10" r="5" fill="var(--logo-accent, #38bdf8)" />
      <g
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M20 15v7" />
        <path d="M9 22h22" />
        <path d="M9 22v3.3" />
        <path d="M20 22v3.3" />
        <path d="M31 22v3.3" />
        <circle cx="9" cy="29.5" r="4.2" />
        <circle cx="20" cy="29.5" r="4.2" />
        <circle cx="31" cy="29.5" r="4.2" />
      </g>
    </svg>
  )
}

// The wordmark is live text rather than artwork: it stays crisp at any size,
// recolours with its surroundings, and keeps the asset to a few hundred bytes.
export default function Logo({ size = 34 }) {
  return (
    <>
      <LogoMark size={size} />
      <span className="brand-name">
        Uplearn<span className="brand-tld">.io</span>
      </span>
    </>
  )
}
