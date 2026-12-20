import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import services from '../data/services.js'

const COMPANY_LINKS = [
  { to: '/method', label: 'The Uplearn.io Method' },
  { to: '/industries', label: 'Industries' },
  { to: '/why-uplearn', label: 'Why Uplearn.io' },
  { to: '/security', label: 'Security & Data' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Uplearn.io home">
              <Logo />
            </Link>
            <p className="footer-about">
              We capture how your best people think and turn it into knowledge your AI agents
              can use. Without putting your experts through weeks of interviews.
            </p>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/uplearn-io/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.3 8.75h3.4V21H3.3V8.75Zm6.2 0h3.26v1.67h.05c.45-.86 1.56-1.77 3.22-1.77 3.45 0 4.08 2.27 4.08 5.22V21h-3.4v-6.02c0-1.44-.03-3.29-2-3.29-2.01 0-2.32 1.57-2.32 3.18V21H9.5V8.75Z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get In Touch</h4>
            <ul>
              <li><a href="mailto:ben@uplearn.io">ben@uplearn.io</a></li>
              <li>3060 Mercer University Dr, Atlanta, GA 30341</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Uplearn.io. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  )
}
