'use client';

import { useEffect, useRef } from 'react';

export default function HorizontalSlider({
  children,
  title,
  autoScroll = true
}: {
  children: React.ReactNode;
  title?: string;
  autoScroll?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);
  const directionRef = useRef<1 | -1>(1);

  function scrollBy(offset: number) {
    if (!ref.current) return;
    ref.current.scrollBy({ left: offset, behavior: 'smooth' });
  }

  useEffect(() => {
    if (!autoScroll || !ref.current) return;

    const el = ref.current;
    const step = 220;

    function tick() {
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      const atStart = el.scrollLeft <= 2;
      if (atEnd) directionRef.current = -1;
      if (atStart) directionRef.current = 1;
      el.scrollBy({ left: step * directionRef.current, behavior: 'smooth' });
    }

    intervalRef.current = window.setInterval(tick, 1800);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [autoScroll]);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-sky-50 to-transparent dark:from-slate-950" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-sky-50 to-transparent dark:from-slate-950" />

      <button
        aria-label={title ? `Prev ${title}` : 'Prev'}
        onClick={() => scrollBy(-380)}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 shadow-soft transition hover:border-sky-200 dark:border-slate-800 dark:bg-slate-900"
      >
        <svg className="h-4 w-4 text-slate-600 dark:text-slate-300" viewBox="0 0 24 24" fill="none">
          <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        aria-label={title ? `Next ${title}` : 'Next'}
        onClick={() => scrollBy(380)}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 shadow-soft transition hover:border-sky-200 dark:border-slate-800 dark:bg-slate-900"
      >
        <svg className="h-4 w-4 text-slate-600 dark:text-slate-300" viewBox="0 0 24 24" fill="none">
          <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        ref={ref}
        className="no-scrollbar flex gap-4 overflow-x-auto pb-3 pr-6"
        onMouseEnter={() => {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
        }}
        onMouseLeave={() => {
          if (!autoScroll) return;
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          intervalRef.current = window.setInterval(() => {
            if (!ref.current) return;
            const el = ref.current;
            const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
            const atStart = el.scrollLeft <= 2;
            if (atEnd) directionRef.current = -1;
            if (atStart) directionRef.current = 1;
            el.scrollBy({ left: 220 * directionRef.current, behavior: 'smooth' });
          }, 2000);
        }}
      >
        {children}
      </div>
    </div>
  );
}
