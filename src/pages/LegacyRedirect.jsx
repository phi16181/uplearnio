import { Navigate, useLocation } from 'react-router-dom'
import { resolveRedirect } from '../data/redirects.js'

// Catch-all for URLs the earlier positioning published. Static stubs handle
// crawlers at build time; this handles anyone who lands here client-side.
export default function LegacyRedirect() {
  const { pathname } = useLocation()
  return <Navigate to={resolveRedirect(pathname) || '/services'} replace />
}
