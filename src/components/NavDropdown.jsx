import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

// Native <details> keeps its own open state, and Header never unmounts, so the
// panel would otherwise stay open across a route change.
export default function NavDropdown({ label, isActive, links, onNavigate }) {
  const ref = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (ref.current) ref.current.open = false
  }, [location.pathname])

  const handleClick = () => {
    if (ref.current) ref.current.open = false
    if (onNavigate) onNavigate()
  }

  return (
    <details className="nav-dropdown" ref={ref}>
      <summary className={isActive ? 'active' : ''}>
        {label}
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="caret">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul className="dropdown-panel">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.end}
              onClick={handleClick}
              className={({ isActive: active }) => (active ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </details>
  )
}
