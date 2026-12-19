import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import ExpertiseCapture from './pages/ExpertiseCapture.jsx'
import Method from './pages/Method.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Industries from './pages/Industries.jsx'
import WhyUplearn from './pages/WhyUplearn.jsx'
import Security from './pages/Security.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import LegacyRedirect from './pages/LegacyRedirect.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/expertise-capture" element={<ExpertiseCapture />} />
          <Route path="/method" element={<Method />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/why-uplearn" element={<WhyUplearn />} />
          <Route path="/security" element={<Security />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Retired URLs from the earlier positioning. */}
          <Route path="/practices" element={<LegacyRedirect />} />
          <Route path="/practices/:slug" element={<LegacyRedirect />} />
          <Route path="/courses" element={<LegacyRedirect />} />
          <Route path="/courses/:slug" element={<LegacyRedirect />} />
          <Route path="/capability-assessment" element={<LegacyRedirect />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
