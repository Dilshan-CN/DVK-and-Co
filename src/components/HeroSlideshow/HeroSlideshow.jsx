import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { heroImages } from '../../data/heroImages';
import { useInterval } from '../../hooks/useInterval';
import './HeroSlideshow.css';

const DWELL_MS = 6000;

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const advance = useCallback(() => {
    setCurrent(c => (c + 1) % heroImages.length);
  }, []);

  useInterval(advance, DWELL_MS, !paused && !prefersReduced);

  const goTo = (idx) => {
    setCurrent(idx);
  };

  const slides = prefersReduced ? [heroImages[0]] : heroImages;

  return (
    <section
      className="hero"
      aria-label="Homepage hero slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((img, idx) => (
        <div
          key={img.src}
          className={`hero-slide${idx === current ? ' hero-slide--active' : ''}`}
          aria-hidden={idx !== current}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="hero-img"
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : undefined}
          />
          <div className="hero-overlay" aria-hidden="true"></div>
        </div>
      ))}

      {/* Text content */}
      <div className="hero-content container">
        <div className="hero-text">
          <p className="hero-eyebrow eyebrow">DVK and Co.</p>
          <h1 className="hero-headline">{heroImages[current].caption}</h1>
          <p className="hero-sub">
            Advocates and legal consultants, Chennai.
          </p>
          <Link to="/book-an-appointment" className="hero-cta">
            Book an appointment &rarr;
          </Link>
        </div>
      </div>

      {/* Progress lines */}
      {!prefersReduced && (
        <div className="hero-progress" role="tablist" aria-label="Slide navigation">
          {heroImages.map((img, idx) => (
            <button
              key={img.src}
              role="tab"
              aria-selected={idx === current}
              aria-label={`Go to slide ${idx + 1}: ${img.alt}`}
              className={`hero-tick${idx === current ? ' hero-tick--active' : ''}`}
              onClick={() => goTo(idx)}
            >
              <span
                className="hero-tick-fill"
                style={idx === current && !paused
                  ? { animationDuration: `${DWELL_MS}ms` }
                  : {}}
              ></span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
