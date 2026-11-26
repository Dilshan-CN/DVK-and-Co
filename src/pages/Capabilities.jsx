import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader/PageHeader';
import Reveal from '../components/Reveal/Reveal';
import { capabilities } from '../data/capabilities';
import './Capabilities.css';

export default function Capabilities() {
  const [active, setActive] = useState(capabilities[0].id);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const match = capabilities.find(c => c.id === id);
      if (match) setActive(id);
    }
  }, [location.hash]);

  const activeCap = capabilities.find(c => c.id === active) || capabilities[0];

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Practice areas"
        title="Capabilities"
        subtitle="The firm advises across six practice areas, with particular depth in civil litigation, property, and commercial matters."
      />

      <section className="section capabilities-layout" aria-label="Practice areas">
        <div className="container">
          <div className="capabilities-grid">
            {/* Left: sticky list */}
            <nav className="capabilities-nav" aria-label="Practice area navigation">
              <ul className="capabilities-nav-list" role="list">
                {capabilities.map((cap) => (
                  <li key={cap.id}>
                    <button
                      id={cap.id}
                      className={`capabilities-nav-btn${active === cap.id ? ' capabilities-nav-btn--active' : ''}`}
                      onClick={() => setActive(cap.id)}
                      aria-current={active === cap.id ? 'true' : undefined}
                    >
                      <span className="capabilities-nav-title">{cap.title}</span>
                      <span className="capabilities-nav-arrow" aria-hidden="true">&rarr;</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right: description */}
            <div className="capabilities-detail">
              <Reveal key={activeCap.id}>
                <span className="eyebrow">{activeCap.title}</span>
                <h2 className="capabilities-detail-title">{activeCap.title}</h2>
                <p className="capabilities-detail-short">{activeCap.shortDescription}</p>
                <hr className="hairline capabilities-detail-rule" />
                <div className="capabilities-detail-body">
                  {activeCap.description.split('\n\n').map((para, i) => (
                    <p key={i}>{para.trim()}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
