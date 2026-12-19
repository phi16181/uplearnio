// Placeholder frames stand in for product screenshots that have not been
// supplied yet. They are deliberately visible as placeholders rather than
// decorative, so nothing ships looking like a finished screenshot when it
// isn't one. Drop a real image in by passing `src`.
export default function ScreenshotFrame({ label, caption, src, alt }) {
  return (
    <figure className="screenshot">
      <div className="screenshot-chrome">
        <span className="screenshot-dot" />
        <span className="screenshot-dot" />
        <span className="screenshot-dot" />
      </div>
      {src ? (
        <img className="screenshot-image" src={src} alt={alt || label} />
      ) : (
        <div className="screenshot-placeholder">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="m3 16 4.5-4.5 3.5 3.5 3-3L21 17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="9" cy="9" r="1.4" fill="currentColor" />
          </svg>
          <b>{label}</b>
          <span>Screenshot placeholder</span>
        </div>
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
