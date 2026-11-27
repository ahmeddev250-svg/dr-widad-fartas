import React, { useEffect, useRef, useState } from 'react';

interface NumberCounterProps {
  end: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

export const NumberCounter: React.FC<NumberCounterProps> = ({
  end,
  decimals = 0,
  suffix = '',
  duration = 1800,
}) => {
  const [displayValue, setDisplayValue] = useState<string>(end.toFixed(decimals));
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(end.toFixed(decimals));
      return;
    }

    const node = elementRef.current;
    if (!node) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * end;
            setDisplayValue(current.toFixed(decimals));
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setDisplayValue(end.toFixed(decimals));
            }
          };

          rafId = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, decimals, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};
