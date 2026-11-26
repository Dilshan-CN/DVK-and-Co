import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import DisclaimerModal from './components/DisclaimerModal/DisclaimerModal';
import Home from './pages/Home';
import People from './pages/People';
import Capabilities from './pages/Capabilities';
import Achievements from './pages/Achievements';
import BookAppointment from './pages/BookAppointment';

const DISCLAIMER_KEY = 'dvk-disclaimer-v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  useEffect(() => {
    const accepted = sessionStorage.getItem(DISCLAIMER_KEY);
    if (!accepted) {
      setDisclaimerOpen(true);
    }
  }, []);

  const handleAccept = () => {
    sessionStorage.setItem(DISCLAIMER_KEY, '1');
    setDisclaimerOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <DisclaimerModal
        open={disclaimerOpen}
        onAccept={handleAccept}
      />

      <Header />

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/people" element={<People />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/book-an-appointment" element={<BookAppointment />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer onDisclaimerOpen={() => setDisclaimerOpen(true)} />
    </>
  );
}

function NotFound() {
  return (
    <main id="main-content" style={{ padding: '8rem 2rem', textAlign: 'left', maxWidth: '1280px', margin: '0 auto' }}>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>404</span>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400, color: 'var(--navy)', marginTop: '0.5rem', marginBottom: '1rem' }}>Page not found</h1>
      <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--muted)', marginBottom: '2rem' }}>The page you are looking for does not exist or has been moved.</p>
      <a href="/" style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--navy)', fontSize: '0.875rem' }}>Return to home &rarr;</a>
    </main>
  );
}
