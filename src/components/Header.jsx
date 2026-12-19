import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import services from '../data/services.js'
import NavDropdown from './NavDropdown.jsx'

const SERVICE_LINKS = [
  { to: '/services', label: 'All Services', end: true },
  ...services.map((service) => ({ to: service.path, label: service.title })),
]

const COMPANY_LINKS = [
  { to: '/why-uplearn', label: 'Why Uplearn.io' },
  { to: '/security', label: 'Security & Data' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { pathname } = location

  const servicesActive = pathname.startsWith('/services') || pathname === '/expertise-capture'
  const companyActive =
    pathname.startsWith('/why-uplearn') ||
    pathname.startsWith('/security') ||
    pathname.startsWith('/about')

  const closeAll = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand" onClick={closeAll}>
          <img src={logo} alt="Uplearn.io logo" />
        </Link>

        <nav className={`main-nav${open ? ' open' : ''}`}>
          <NavLink to="/" end onClick={closeAll} className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>

          <NavDropdown
            label="Services"
            isActive={servicesActive}
            links={SERVICE_LINKS}
            onNavigate={closeAll}
          />

          <NavLink to="/method" onClick={closeAll} className={({ isActive }) => (isActive ? 'active' : '')}>
            Method
          </NavLink>

          <NavLink to="/industries" onClick={closeAll} className={({ isActive }) => (isActive ? 'active' : '')}>
            Industries
          </NavLink>

          <NavDropdown
            label="Company"
            isActive={companyActive}
            links={COMPANY_LINKS}
            onNavigate={closeAll}
          />

          <NavLink to="/contact" onClick={closeAll} className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/contact" className="btn btn-primary">
            Book a Scoping Call
          </Link>
          <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
