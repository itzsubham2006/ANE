import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import CtaBand from './components/CtaBand';
import Footer from './components/Footer';
import ContactPanel from './components/ContactPanel';
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import ServicesPage from './components/pages/ServicesPage';
import ServiceDetailPage from './components/pages/ServiceDetailPage';
import SolutionsPage from './components/pages/SolutionsPage';
import ContactPage from './components/pages/ContactPage';
import LegalPage from './components/pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const { pathname } = useLocation();
  const hideCta = pathname === '/contact' || pathname === '/privacy' || pathname === '/terms';

  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header onOpenContact={() => setContactOpen(true)} />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onOpenContact={() => setContactOpen(true)} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage onOpenContact={() => setContactOpen(true)} />} />
          <Route
            path="/services/:slug"
            element={<ServiceDetailPage onOpenContact={() => setContactOpen(true)} />}
          />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route path="*" element={<HomePage onOpenContact={() => setContactOpen(true)} />} />
        </Routes>
      </main>

      {!hideCta && <CtaBand onOpenContact={() => setContactOpen(true)} />}
      <Footer />
      <ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}

