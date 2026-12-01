'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Slide-up-on-scroll, like the reference site's sal.js reveals. CSS does the animation
 * (see .dx-reveal in globals.css); this only adds `dx-in` once the element is in view.
 * A CSS failsafe shows the content after 2.5s even if this never runs.
 */
export default function Reveal({
  children, delay = 0, y = 24, className = '', as = 'div', id,
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li'; id?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return; // CSS failsafe reveals it
    const io = new IntersectionObserver(
      entries => { if (entries.some(e => e.isIntersecting)) { setInView(true); io.disconnect(); } },
      { rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const props = {
    id,
    className: `dx-reveal ${inView ? 'dx-in' : ''} ${className}`,
    style: { '--d': `${delay}s`, '--y': `${y}px` } as CSSProperties,
  };
  return as === 'li'
    ? <li ref={el => { ref.current = el; }} {...props}>{children}</li>
    : <div ref={el => { ref.current = el; }} {...props}>{children}</div>;
}
