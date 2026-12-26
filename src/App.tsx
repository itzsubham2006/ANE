import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactPanel from './components/ContactPanel';
import HomePage from './components/pages/HomePage';

const AboutPage = lazy(() => import('./components/pages/AboutPage'));
const ServicesPage = lazy(() => import('./components/pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./components/pages/ServiceDetailPage'));
const SolutionsPage = lazy(() => import('./components/pages/SolutionsPage'));
const PricingPage = lazy(() => import('./components/pages/PricingPage'));
const ContactPage = lazy(() => import('./components/pages/ContactPage'));
const LegalPage = lazy(() => import('./components/pages/LegalPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactStartForm, setContactStartForm] = useState(false);
  const [playing, setPlaying] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const { pathname } = useLocation();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setPlaying(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isHome = pathname === '/';
  const openContact = () => {
    setContactStartForm(false);
    setContactOpen(true);
  };
  const openInquiryForm = () => {
    setContactStartForm(true);
    setContactOpen(true);
  };

  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        floating={isHome}
        playing={isHome ? playing : undefined}
        onToggleMotion={isHome ? () => setPlaying((p) => !p) : undefined}
        onOpenContact={openContact}
      />

      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage onOpenContact={openContact} playing={playing} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/services"
              element={
                <div className="legacy-scope">
                  <ServicesPage onOpenContact={openContact} />
                </div>
              }
            />
            <Route
              path="/services/:slug"
              element={
                <div className="legacy-scope">
                  <ServiceDetailPage onOpenContact={openContact} />
                </div>
              }
            />
            <Route
              path="/solutions"
              element={
                <div className="legacy-scope">
                  <SolutionsPage />
                </div>
              }
            />
            <Route path="/pricing" element={<PricingPage onRequestQuote={openInquiryForm} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<HomePage onOpenContact={openContact} playing={playing} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <ContactPanel
        open={contactOpen}
        initialForm={contactStartForm}
        onClose={() => {
          setContactOpen(false);
          setContactStartForm(false);
        }}
      />
    </>
  );
}
