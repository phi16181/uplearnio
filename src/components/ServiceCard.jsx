import { Link } from 'react-router-dom'

export default function ServiceCard({ title, oneLine, gradient, path, core }) {
  return (
    <Link to={path} className="course-card">
      <div className="course-card-media" style={{ background: gradient }}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4.5" stroke="white" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="1.5" fill="white" />
        </svg>
      </div>
      <div className="course-card-body">
        <div className="course-track">{core ? 'Core service' : 'Service'}</div>
        <h3>{title}</h3>
        <p>{oneLine}</p>
        <span className="card-link">
          Read more
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}
