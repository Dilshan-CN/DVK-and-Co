import { useRef, useEffect, useState } from 'react';
import { useScrollOffset } from '../../hooks/useScrollOffset';
import './ParallaxBand.css';

export default function ParallaxBand({ image, alt, quote = null }) {
  const ref = useRef(null);
  const scrollY = useScrollOffset();
  const [offset, setOffset] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const bandCenter = rect.top + window.scrollY + rect.height / 2;
    const viewCenter = window.scrollY + window.innerHeight / 2;
    const dist = viewCenter - bandCenter;
    // max ±40px
    const clamped = Math.max(-40, Math.min(40, dist * 0.15));
    setOffset(clamped);
  }, [scrollY, prefersReduced]);

  return (
    <div ref={ref} className="parallax-band" role="img" aria-label={alt}>
      <div
        className="parallax-band-inner"
        style={{ transform: prefersReduced ? 'none' : `translateY(${offset}px)` }}
      >
        <img
          src={image}
          alt=""
          className="parallax-band-img"
          aria-hidden="true"
          loading="lazy"
        />
      </div>
      <div className="parallax-band-overlay" aria-hidden="true"></div>
      {quote && (
        <div className="parallax-band-quote container">
          <blockquote>
            <p>{quote}</p>
          </blockquote>
        </div>
      )}
    </div>
  );
}
