'use client';

import { useLayoutEffect, useRef } from 'react';

import type { CSSProperties, ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
};

type RevealStyle = CSSProperties & {
  '--reveal-delay': string;
  '--reveal-offset': string;
};

export function Reveal({ children, className = '', delay = 0, offset = 14 }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = elementRef.current;

    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const bounds = element.getBoundingClientRect();
    const isInitiallyVisible = bounds.top < window.innerHeight && bounds.bottom > 0;

    if (isInitiallyVisible) {
      return;
    }

    element.classList.remove('is-visible');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        element.classList.add('is-visible');
        observer.disconnect();
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const style: RevealStyle = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-offset': `${offset}px`,
  };

  return (
    <div ref={elementRef} className={`reveal is-visible ${className}`} style={style}>
      {children}
    </div>
  );
}
