import { useEffect, useRef } from 'react';

/**
 * Runs a callback at a given interval (ms).
 * Clears the interval when the component unmounts.
 */
export function useInterval(callback, delay, active = true) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!active || delay == null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay, active]);
}
