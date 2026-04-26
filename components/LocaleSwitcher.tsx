'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const localeOptions = [
  { code: 'vi', label: 'VI', name: 'Vietnamese', icon: '/icons/flag-vi.svg' },
  { code: 'en', label: 'EN', name: 'English', icon: '/icons/flag-en.svg' }
] as const;

export default function LocaleSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const pathWithoutLocale = pathname.replace(/^\/(vi|en)/, '');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const active = localeOptions.find((item) => item.code === locale) || localeOptions[0];

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-label="Language"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 min-w-[96px] items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 text-sm font-semibold shadow-soft transition dark:border-slate-800/70 dark:bg-slate-900/80"
      >
        <img src={active.icon} alt="" className="h-4 w-4" />
        <span className="text-slate-700 dark:text-slate-200">{active.label}</span>
        <img src="/icons/chevron-down.svg" alt="" className="h-4 w-4 text-slate-500 dark:text-slate-300" />
      </button>
      {open ? (
        <div className="absolute right-0 mt-2 w-40 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
          {localeOptions.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                setOpen(false);
                router.push(`/${item.code}${pathWithoutLocale}`);
              }}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                item.code === locale
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <img src={item.icon} alt="" className="h-4 w-4" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
