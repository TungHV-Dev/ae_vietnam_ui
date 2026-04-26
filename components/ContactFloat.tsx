'use client';

import { useEffect, useState } from 'react';

export default function ContactFloat() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowBackToTop(window.scrollY > 500);
    }
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed right-6 z-50 flex flex-col gap-3 transition-all ${
        showBackToTop ? 'bottom-24' : 'bottom-6'
      }`}
    >
      <a
        href="https://www.facebook.com/messages"
        aria-label="Messenger"
        className="group flex h-14 w-14 animate-bounce-slow items-center justify-center rounded-full bg-white/95 shadow-soft transition hover:-translate-y-1"
        style={{ animationDelay: '0ms' }}
      >
        <img src="/icons/messenger.svg" alt="" className="h-10 w-10" />
      </a>
      <a
        href="https://zalo.me"
        aria-label="Zalo"
        className="group flex h-14 w-14 animate-bounce-slow items-center justify-center rounded-full bg-white/95 shadow-soft transition hover:-translate-y-1"
        style={{ animationDelay: '200ms' }}
      >
        <img src="/icons/zalo.svg" alt="" className="h-10 w-10" />
      </a>
    </div>
  );
}
