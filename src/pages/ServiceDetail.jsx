import { Link, Navigate, useParams } from 'react-router-dom'
import { getServiceBySlug } from '../data/services.js'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) return <Navigate to="/services" replace />
  // The core service has its own top-level page; don't serve it twice.
  if (service.core) return <Navigate to={service.path} replace />

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Service</span>
          <h1>{service.title}</h1>
          <p className="lead">{service.tagline}</p>
          <div className="hero-cta">
            <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
            <Link to="/services" className="btn btn-ghost">All Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">The Problem</span>
              <h2>{service.oneLine}</h2>
              <p>{service.problem}</p>
            </div>
            <div className="panel">
              <h3>What you get</h3>
              <ul className="included-list">
                {service.whatYouGet.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Do</span>
            <h2>The work, in order</h2>
          </div>
          <ol className="run-steps">
            {service.whatWeDo.map((item, index) => (
              <li key={item}>
                <span className="run-step-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p>{item}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Where It Starts</span>
            <h2>This works best on captured expertise</h2>
            <p>
              Both of these services lean on knowledge that has been captured and confirmed. If
              that has not happened yet, start there.
            </p>
          </div>
          <div className="section-cta">
            <Link to="/expertise-capture" className="btn btn-outline">
              Expertise Capture
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Talk it through</h2>
          <p>
            Tell us what your agent is doing today and where you suspect it is wrong. That is
            usually enough to scope this.
          </p>
          <Link to="/contact" className="btn btn-primary">Book a Scoping Call</Link>
        </div>
      </section>
    </>
  )
}
