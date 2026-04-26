'use client';

import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 500);
    }
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      aria-label="Back to top"
      title="Về đầu trang"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-50 flex animate-bounce-slow items-center gap-2 rounded-full border border-white/90 bg-gradient-to-r from-white via-sky-100 to-sky-200 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_12px_24px_rgba(14,165,233,0.3)] ring-1 ring-slate-900/10 transition hover:-translate-y-1 hover:border-white hover:text-slate-950 hover:shadow-[0_16px_30px_rgba(14,165,233,0.38)] dark:border-sky-400/40 dark:bg-gradient-to-r dark:from-slate-900 dark:via-sky-900/80 dark:to-blue-900 dark:text-white"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-soft">
        <svg className="h-4 w-4 animate-bounce-slow" viewBox="0 0 24 24" fill="none">
          <path d="M12 5L6 11H9V19H15V11H18L12 5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>Về đầu trang</span>
    </button>
  );
}
