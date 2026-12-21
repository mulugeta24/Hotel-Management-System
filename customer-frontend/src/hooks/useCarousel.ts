import { useState, useEffect, useCallback, useRef } from 'react';

interface UseCarouselOptions {
  total: number;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  loop?: boolean;
}

export function useCarousel({ total, autoPlay = false, autoPlayInterval = 5000, loop = true }: UseCarouselOptions) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (loop ? (prev + 1) % total : Math.min(prev + 1, total - 1)));
  }, [total, loop]);

  const prev = useCallback(() => {
    setCurrent((prev) => (loop ? (prev - 1 + total) % total : Math.max(prev - 1, 0)));
  }, [total, loop]);

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(index, total - 1)));
  }, [total]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    timerRef.current = setInterval(next, autoPlayInterval);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [autoPlay, autoPlayInterval, paused, next]);

  return { current, next, prev, goTo, paused, setPaused };
}
