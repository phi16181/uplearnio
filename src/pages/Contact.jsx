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

// There is no backend behind this site, so the form composes an email in the
// visitor's own client. Swap this for a real form endpoint when one exists;
// every field is already named for it.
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
  const subject = form.company ? `Scoping call: ${form.company}` : 'Scoping call enquiry'
  return `mailto:ben@uplearn.io?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export default function Contact() {
  const [form, setForm] = useState(BLANK)
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    window.location.href = buildMailto(form)
    setSent(true)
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
              <button type="submit" className="btn btn-primary btn-block">
                Request a Scoping Call
              </button>
              <p className="form-note">
                {sent
                  ? 'Your email client should have opened with this filled in. If it did not, write to ben@uplearn.io directly.'
                  : 'This opens a pre-filled email in your own mail client. Nothing is sent from this page.'}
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
