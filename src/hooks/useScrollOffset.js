import { useState, useEffect, useRef } from 'react';

/**
 * Returns the current window scroll Y position.
 * Updates are throttled via requestAnimationFrame.
 */
export function useScrollOffset() {
  const [scrollY, setScrollY] = useState(0);
  const rafId = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) return;
      rafId.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId.current = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return scrollY;
}
