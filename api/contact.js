// The endpoint behind the contact form.
//
// Vercel serves any file under api/ as a function at /api/<name>, independent
// of the framework, so this runs alongside the prerendered static build and
// changes nothing about how the site is built or deployed.
//
// Mail goes out over Resend's HTTPS API rather than SMTP. A serverless
// function has no local mail transport the way a PHP host does, and holding an
// SMTP connection open from one is unreliable.
//
// Environment, set on the Vercel project for Production and Preview:
//
//   RESEND_API_KEY  required. Without it this answers 503 and the form falls
//                   back to the visitor's own mail client, so a missing key
//                   loses nobody.
//   CONTACT_TO      optional, defaults to the address published on the site.
//   CONTACT_FROM    optional, defaults to forms@mail.uplearn.io.
//
// CONTACT_FROM must sit on a domain verified in Resend. Keep it on a
// subdomain: adding a sender's SPF record to uplearn.io itself risks the
// records that deliver the inbox.

const TO = process.env.CONTACT_TO || 'ben@uplearn.io'
const FROM = process.env.CONTACT_FROM || 'Uplearn.io <forms@mail.uplearn.io>'

// Field, the label it gets in the email, and the longest value accepted.
// Anything not listed here is dropped rather than forwarded.
const FIELDS = [
  { key: 'name', label: 'Name', max: 120, required: true },
  { key: 'email', label: 'Work email', max: 180, required: true },
  { key: 'company', label: 'Company', max: 160 },
  { key: 'jobTitle', label: 'Role', max: 160 },
  { key: 'role', label: 'Role or domain that would hurt most to lose', max: 400 },
  { key: 'agentStatus', label: 'Agent status', max: 120 },
  { key: 'message', label: 'Message', max: 4000 },
]

// A bot fills in every field it finds, including one no person can see, and it
// submits faster than anyone can type. Neither check replaces a real challenge
// if this ever draws targeted abuse, but together they absorb the ambient
// noise any public form collects.
const MIN_FILL_MS = 3000

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Values reach a header (From, Reply-To, Subject), so no line breaks.
const oneLine = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim()

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string' && req.body) {
    try {
      return JSON.parse(req.body)
    } catch {
      return null
    }
  }
  return null
}

export default async function handler(req, res) {
  // A plain GET says whether the function is routed and whether the key
  // landed, which is the quickest way to tell a routing problem from a
  // configuration one. It never reveals the key itself.
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, configured: Boolean(process.env.RESEND_API_KEY) })
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = readBody(req)
  if (!body) return res.status(400).json({ error: 'Expected a JSON body' })

  // Quietly accept what the checks above are for. Telling a bot it failed only
  // teaches it which field to leave alone next time. It is logged rather than
  // dropped without trace, so a real submission caught by mistake can still be
  // recovered from the function log.
  const elapsed = Date.now() - Number(body.startedAt || 0)
  const trap = body.website ? 'filled the hidden field'
    : (body.startedAt && Number.isFinite(elapsed) && elapsed < MIN_FILL_MS) ? `submitted in ${elapsed}ms`
    : null
  if (trap) {
    console.warn(`contact: dropped a submission that ${trap}`, {
      email: String(body.email || '').slice(0, 180),
      name: String(body.name || '').slice(0, 120),
    })
    return res.status(200).json({ ok: true })
  }

  const values = {}
  for (const field of FIELDS) {
    const value = String(body[field.key] ?? '').trim().slice(0, field.max)
    if (field.required && !value) {
      return res.status(400).json({ error: `${field.label} is required` })
    }
    values[field.key] = value
  }

  if (!EMAIL.test(values.email)) {
    return res.status(400).json({ error: 'That work email does not look right' })
  }

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('contact: RESEND_API_KEY is not set on this environment')
    return res.status(503).json({ error: 'The form is not accepting messages right now' })
  }

  const text = FIELDS.filter((field) => values[field.key])
    .map((field) =>
      field.max > 200
        ? `${field.label}:\n${values[field.key]}`
        : `${field.label}: ${values[field.key]}`)
    .join('\n\n')

  const subject = values.company
    ? `Scoping call: ${oneLine(values.company)}`
    : 'Scoping call inquiry'

  // From stays on the verified domain and the visitor goes in Reply-To. Putting
  // their address in From is the forged sender that gets mail filed as spam.
  const payload = {
    from: FROM,
    to: [TO],
    reply_to: `${oneLine(values.name)} <${oneLine(values.email)}>`,
    subject,
    text: `${text}\n\nSent from the contact form at uplearn.io.\n`,
  }

  let response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch (error) {
    console.error('contact: could not reach Resend', error)
    return res.status(502).json({ error: 'Could not send the message' })
  }

  if (!response.ok) {
    // The provider's reason goes to the function log, not to the visitor.
    console.error('contact: Resend refused the message', response.status, await response.text())
    return res.status(502).json({ error: 'Could not send the message' })
  }

  return res.status(200).json({ ok: true })
}
