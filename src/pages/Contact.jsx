import { useState } from 'react'

const BLANK = {
  name: '',
  email: '',
  company: '',
  jobTitle: '',
  role: '',
  agentStatus: '',
  message: '',
}

const AGENT_OPTIONS = [
  'Agents are in production',
  'Agents are in pilot',
  'We are evaluating platforms',
  'Nothing running yet',
]

// The form posts to /api/contact, a Vercel function that sends the message on.
// This builds the same message as a mailto, kept as the fallback for when that
// endpoint cannot be reached: a visitor who filled the form in should never
// lose it to an error on our side.
function buildMailto(form) {
  const lines = [
    `Name: ${form.name}`,
    `Work email: ${form.email}`,
    `Company: ${form.company}`,
    `Role: ${form.jobTitle}`,
    '',
    'Role or domain that would hurt most to lose:',
    form.role,
    '',
    `Agent status: ${form.agentStatus}`,
    '',
    'Message:',
    form.message,
  ]
  const subject = form.company ? `Scoping call: ${form.company}` : 'Scoping call inquiry'
  return `mailto:ben@uplearn.io?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

const NOTES = {
  idle: 'We read every one of these. Expect a reply from a person, not a sequence.',
  sending: 'Sending\u2026',
  sent: 'Thank you. Your message is in, and a reply will come from ben@uplearn.io.',
}

export default function Contact() {
  const [form, setForm] = useState(BLANK)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  // When the form was first drawn, so the endpoint can tell a person filling it
  // in from a bot that submitted the instant the page loaded.
  const [startedAt] = useState(() => Date.now())
  // Named to look worth filling in to a bot reading the markup, and hidden from
  // everyone else. Anything in it means the submission was not typed.
  const [website, setWebsite] = useState('')

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website, startedAt }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'The message did not go through')
      }
      setForm(BLANK)
      setStatus('sent')
    } catch (sendError) {
      setError(sendError.message)
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Which role would hurt most to lose?</h1>
          <p className="lead">
            That is the question a scoping call starts from. Tell us the role, what your agents are
            doing today, and we will tell you whether there is enough of a record to capture from.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Tell us about the role</h2>
              <div className="field-row">
                <label>
                  <span>Name</span>
                  <input type="text" value={form.name} onChange={update('name')} required />
                </label>
                <label>
                  <span>Work email</span>
                  <input type="email" value={form.email} onChange={update('email')} required />
                </label>
              </div>
              <div className="field-row">
                <label>
                  <span>Company</span>
                  <input type="text" value={form.company} onChange={update('company')} />
                </label>
                <label>
                  <span>Your role</span>
                  <input type="text" value={form.jobTitle} onChange={update('jobTitle')} />
                </label>
              </div>
              <label>
                <span>Which role or domain would hurt most to lose?</span>
                <input
                  type="text"
                  value={form.role}
                  onChange={update('role')}
                  placeholder={'Senior claims adjusters, control room operators, incident response\u2026'}
                />
              </label>
              <label>
                <span>Where are you with agents?</span>
                <select value={form.agentStatus} onChange={update('agentStatus')}>
                  <option value="">Select one</option>
                  {AGENT_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Anything else worth knowing</span>
                <textarea rows="5" value={form.message} onChange={update('message')} />
              </label>
              <label className="hp-field" aria-hidden="true">
                <span>Website</span>
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </label>
              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={status === 'sending' || status === 'sent'}
              >
                {status === 'sending' ? 'Sending\u2026' : 'Request a Scoping Call'}
              </button>
              <p className={status === 'error' ? 'form-note is-error' : 'form-note'} aria-live="polite">
                {status === 'error' ? (
                  <>
                    {error}. Nothing is lost:{' '}
                    <a href={buildMailto(form)}>send it from your own mail client</a>, or write to
                    ben@uplearn.io directly.
                  </>
                ) : (
                  NOTES[status]
                )}
              </p>
            </form>

            <aside className="contact-aside">
              <div className="panel">
                <h2>What happens on the call</h2>
                <ul className="included-list">
                  <li>Which decisions in the role actually carry the risk</li>
                  <li>Who makes them well, and how thin that bench is</li>
                  <li>What record exists to capture from</li>
                  <li>What your agent is doing with that work today</li>
                  <li>Whether capture is worth doing at all for this role</li>
                </ul>
              </div>
              <div className="contact-card">
                <h3>Email</h3>
                <p><a href="mailto:ben@uplearn.io">ben@uplearn.io</a></p>
              </div>
              <div className="contact-card">
                <h3>Address</h3>
                <p>3060 Mercer University Dr<br />Atlanta, GA 30341</p>
              </div>
              <div className="contact-card">
                <h3>Elsewhere</h3>
                <p>
                  <a href="https://www.linkedin.com/company/uplearn-io/" target="_blank" rel="noreferrer">LinkedIn</a>
                  {' '}&middot;{' '}
                  <a href="https://x.com/UpLearnio" target="_blank" rel="noreferrer">Twitter</a>
                  {' '}&middot;{' '}
                  <a href="https://www.facebook.com/profile.php?id=61581394787873" target="_blank" rel="noreferrer">Facebook</a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
