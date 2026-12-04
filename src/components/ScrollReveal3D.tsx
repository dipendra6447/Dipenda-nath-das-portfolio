import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollReveal3DProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Smooth 3D perspective scroll-reveal wrapper using IntersectionObserver.
 * Animates only compositor properties (transform & opacity) and keeps content
 * immediately readable under reduced-motion preferences.
 */
export function ScrollReveal3D({ children, className = '', delayMs = 0 }: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'perspective(1100px) translate3d(0, 0, 0) rotateX(0deg)'
          : 'perspective(1100px) translate3d(0, 26px, 0) rotateX(5deg)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '620ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
