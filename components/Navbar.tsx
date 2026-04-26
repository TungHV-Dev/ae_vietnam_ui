'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND_ASSETS, COMPANY_NAME } from '@/lib/brand';
import { t } from '@/lib/i18n';
import LocaleSwitcher from '@/components/LocaleSwitcher';

const navItems = [
  { key: 'home', href: '' },
  { key: 'products', href: 'products' },
  { key: 'services', href: 'services' },
  { key: 'articles', href: 'articles' },
  { key: 'contact', href: 'contact' }
] as const;

export default function Navbar({ locale }: { locale: string }) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  const getItemPath = (href: string) => `/${locale}/${href}`.replace(/\/$/, '') || `/${locale}`;
  const getTabKeyFromPath = (path: string) => {
    const matched = navItems.find((item) => getItemPath(item.href) === path);
    return matched?.key || 'home';
  };
  const [isDark, setIsDark] = useState(false);
  const [isContactMenuOpen, setIsContactMenuOpen] = useState(false);
  const [isMobileContactMenuOpen, setIsMobileContactMenuOpen] = useState(false);
  const [selectedTabKey, setSelectedTabKey] = useState<(typeof navItems)[number]['key']>(
    getTabKeyFromPath(normalizedPath)
  );
  const navRef = useRef<HTMLDivElement>(null);
  const navPillRef = useRef<HTMLSpanElement>(null);
  const navMobileRef = useRef<HTMLDivElement>(null);
  const navMobilePillRef = useRef<HTMLSpanElement>(null);
  const desktopContactMenuRef = useRef<HTMLDivElement>(null);
  const mobileContactMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', shouldDark);
    setIsDark(shouldDark);
  }, []);

  useEffect(() => {
    function getRelativeOffset(target: HTMLElement, container: HTMLElement) {
      let left = 0;
      let top = 0;
      let current: HTMLElement | null = target;

      while (current && current !== container) {
        left += current.offsetLeft;
        top += current.offsetTop;
        current = current.offsetParent as HTMLElement | null;
      }

      return { left, top };
    }

    function updatePill(container: HTMLDivElement | null, pill: HTMLSpanElement | null) {
      if (!container || !pill) return;
      const active = container.querySelector<HTMLElement>('[data-active="true"]');
      if (!active) {
        pill.style.opacity = '0';
        return;
      }
      const { left, top } = getRelativeOffset(active, container);
      pill.style.opacity = '1';
      pill.style.transform = 'translateX(0)';
      pill.style.left = `${left}px`;
      pill.style.width = `${active.offsetWidth}px`;
      pill.style.height = `${active.offsetHeight}px`;
      pill.style.top = `${top}px`;
    }

    const handle = () => {
      updatePill(navRef.current, navPillRef.current);
      updatePill(navMobileRef.current, navMobilePillRef.current);
    };

    handle();
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, [isContactMenuOpen, isMobileContactMenuOpen, normalizedPath]);

  useEffect(() => {
    setIsContactMenuOpen(false);
    setIsMobileContactMenuOpen(false);
    setSelectedTabKey(getTabKeyFromPath(normalizedPath));
  }, [normalizedPath]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (desktopContactMenuRef.current && !desktopContactMenuRef.current.contains(target)) {
        setIsContactMenuOpen(false);
      }

      if (mobileContactMenuRef.current && !mobileContactMenuRef.current.contains(target)) {
        setIsMobileContactMenuOpen(false);
      }
    }

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setIsDark(next);
  }

  function Chevron({ open }: { open: boolean }) {
    return (
      <svg
        className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b-0 bg-[linear-gradient(90deg,rgba(196,222,246,0.99),rgba(224,239,252,1),rgba(204,228,249,0.99))] shadow-[0_16px_34px_rgba(37,99,235,0.12),0_4px_12px_rgba(15,23,42,0.06)] backdrop-blur-xl before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,rgba(255,255,255,0.24),rgba(255,255,255,0.9),rgba(255,255,255,0.24))] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[linear-gradient(90deg,rgba(14,165,233,0.08),rgba(37,99,235,0.24),rgba(14,165,233,0.08))] dark:bg-[linear-gradient(90deg,rgba(9,24,43,0.92),rgba(13,34,58,0.9),rgba(11,25,46,0.94))] dark:shadow-[0_16px_36px_rgba(2,6,23,0.36)]">
      <div className="mx-auto flex w-[min(1320px,96vw)] items-center justify-between gap-4 py-4 md:flex-nowrap">
        <Link
          className="flex min-w-0 shrink-0 items-center gap-3 md:max-w-[280px] lg:max-w-[420px]"
          href={`/${locale}`}
          aria-label={t(locale, 'brand.ariaLabel')}
        >
          <img
            src={BRAND_ASSETS.logoCompact}
            alt={COMPANY_NAME}
            className="h-11 w-auto rounded-xl border border-slate-200 bg-white object-contain p-1 shadow-soft dark:border-slate-800/70 dark:bg-slate-900"
          />
          <div className="min-w-0">
            <div className="truncate text-lg font-bold tracking-wide text-slate-900 dark:text-slate-100 lg:hidden">
              {t(locale, 'brand.name')}
            </div>
            <div className="hidden leading-tight lg:block">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-800/80 dark:text-slate-400">
                {t(locale, 'brand.tagline')}
              </div>
              <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 bg-clip-text text-lg font-bold tracking-wide text-transparent dark:from-sky-300 dark:via-blue-300 dark:to-cyan-200">
                {t(locale, 'brand.name')}
              </div>
            </div>
          </div>
        </Link>

        <nav
          ref={navRef}
          className="relative hidden shrink-0 items-center justify-center gap-2 whitespace-nowrap px-1 md:flex"
        >
          <span
            ref={navPillRef}
            className="absolute rounded-full border border-sky-300/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.62),rgba(232,243,255,0.58))] shadow-[0_6px_16px_rgba(37,99,235,0.08)] transition-all duration-300 ease-out dark:border-sky-300/10 dark:bg-white/10 dark:shadow-[0_10px_24px_rgba(2,6,23,0.24)]"
          />
          {navItems.map((item) => {
            const fullPath = getItemPath(item.href);
            const isActive = selectedTabKey === item.key;
            if (item.key === 'contact') {
              const isHighlighted = isActive;
              return (
                <div key={item.key} ref={desktopContactMenuRef} className="relative">
                  <button
                    type="button"
                    data-active={isHighlighted ? 'true' : 'false'}
                    aria-expanded={isContactMenuOpen}
                    onClick={() => {
                      setSelectedTabKey('contact');
                      setIsContactMenuOpen((prev) => !prev);
                    }}
                    className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
                      isHighlighted
                        ? 'text-blue-950 dark:text-sky-100'
                        : 'text-slate-700 hover:bg-white/38 hover:text-blue-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                  >
                    {t(locale, `nav.${item.key}`)}
                    <Chevron open={isContactMenuOpen} />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full z-30 mt-3 w-64 -translate-x-1/2 rounded-2xl border border-sky-100/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(232,242,255,0.94))] p-2 shadow-[0_20px_42px_rgba(37,99,235,0.16)] backdrop-blur-xl transition duration-200 dark:border-slate-800/80 dark:bg-[linear-gradient(180deg,rgba(10,18,32,0.98),rgba(17,24,39,0.98))] dark:shadow-[0_22px_44px_rgba(2,6,23,0.5)] ${
                      isContactMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  >
                    <Link
                      href={`/${locale}/contact?type=consulting`}
                      onClick={() => {
                        setSelectedTabKey('contact');
                        setIsContactMenuOpen(false);
                      }}
                      className="flex rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-sky-100/95 hover:text-blue-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-300"
                    >
                      {t(locale, 'nav.contactConsulting')}
                    </Link>
                    <Link
                      href={`/${locale}/contact?type=support`}
                      onClick={() => {
                        setSelectedTabKey('contact');
                        setIsContactMenuOpen(false);
                      }}
                      className="flex rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-sky-100/95 hover:text-blue-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-300"
                    >
                      {t(locale, 'nav.contactSupport')}
                    </Link>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.key}
                data-active={isActive ? 'true' : 'false'}
                className={`relative z-10 inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
                  isActive
                    ? 'text-blue-950 dark:text-sky-100'
                    : 'text-slate-700 hover:bg-white/38 hover:text-blue-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
                href={fullPath}
                onClick={() => setSelectedTabKey(item.key)}
              >
                {t(locale, `nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center justify-end gap-3 md:flex">
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className={`relative flex h-9 w-[78px] items-center rounded-full border p-0.5 shadow-soft transition ${
              isDark
                ? 'border-blue-500/60 bg-blue-600/25 hover:border-blue-400'
                : 'border-amber-300/80 bg-amber-400/25 hover:border-amber-300'
            }`}
          >
            <span
              className={`absolute left-0.4 top-0.4 h-8 w-8 rounded-full shadow-soft transition ${
                isDark
                  ? 'translate-x-[41px] bg-slate-900 ring-1 ring-blue-400/60'
                  : 'translate-x-[-1px] bg-white ring-1 ring-amber-300/70'
              }`}
            />
            <span className="relative z-10 flex w-full items-center justify-between px-1">
              <span className="grid h-8 w-8 place-items-center translate-x-[-4px]">
                <svg
                  className={`h-4 w-4 ${isDark ? 'text-slate-300/60' : 'text-amber-500'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5M4.7 4.7L6.9 6.9M17.1 17.1L19.3 19.3M17.1 6.9L19.3 4.7M4.7 19.3L6.9 17.1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="grid h-8 w-8 place-items-center translate-x-[4px]">
                <svg
                  className={`h-4 w-4 ${isDark ? 'text-blue-300' : 'text-slate-400/70'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M20 14.5C18.7 15.3 17.2 15.8 15.6 15.8C11 15.8 7.2 12.1 7.2 7.5C7.2 5.9 7.7 4.4 8.5 3.2C5 4.2 2.5 7.5 2.5 11.4C2.5 16.1 6.4 20 11.1 20C15 20 18.3 17.5 20 14.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </button>
          <LocaleSwitcher locale={locale} />
          <a
            href={`/${locale}/login`}
            target="_blank"
            rel="noreferrer"
            className="h-9 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-400 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)] inline-flex items-center"
          >
            {t(locale, 'nav.login')}
          </a>
        </div>
      </div>

      <div className="mx-auto w-[min(1180px,92vw)] pb-3 md:hidden">
        <div className="mb-3 flex items-center justify-end gap-3">
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className={`relative flex h-9 w-[78px] items-center rounded-full border p-0.5 shadow-soft transition ${
              isDark
                ? 'border-blue-500/60 bg-blue-600/25 hover:border-blue-400'
                : 'border-amber-300/80 bg-amber-400/25 hover:border-amber-300'
            }`}
          >
            <span
              className={`absolute left-0.4 top-0.4 h-8 w-8 rounded-full shadow-soft transition ${
                isDark
                  ? 'translate-x-[41px] bg-slate-900 ring-1 ring-blue-400/60'
                  : 'translate-x-[-1px] bg-white ring-1 ring-amber-300/70'
              }`}
            />
            <span className="relative z-10 flex w-full items-center justify-between px-1">
              <span className="grid h-8 w-8 place-items-center translate-x-[-4px]">
                <svg
                  className={`h-4 w-4 ${isDark ? 'text-slate-300/60' : 'text-amber-500'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5M4.7 4.7L6.9 6.9M17.1 17.1L19.3 19.3M17.1 6.9L19.3 4.7M4.7 19.3L6.9 17.1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="grid h-8 w-8 place-items-center translate-x-[4px]">
                <svg
                  className={`h-4 w-4 ${isDark ? 'text-blue-300' : 'text-slate-400/70'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M20 14.5C18.7 15.3 17.2 15.8 15.6 15.8C11 15.8 7.2 12.1 7.2 7.5C7.2 5.9 7.7 4.4 8.5 3.2C5 4.2 2.5 7.5 2.5 11.4C2.5 16.1 6.4 20 11.1 20C15 20 18.3 17.5 20 14.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </button>
          <LocaleSwitcher locale={locale} />
          <a
            href={`/${locale}/login`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-400 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)]"
          >
            {t(locale, 'nav.login')}
          </a>
        </div>
        <nav
          ref={navMobileRef}
          className="relative flex flex-wrap gap-2 px-1"
        >
          <span
            ref={navMobilePillRef}
            className="absolute rounded-full border border-white/80 bg-white/78 shadow-[0_8px_18px_rgba(15,23,42,0.08)] transition-all duration-300 ease-out dark:border-sky-300/10 dark:bg-white/10 dark:shadow-[0_10px_24px_rgba(2,6,23,0.24)]"
          />
          {navItems.map((item) => {
            const fullPath = getItemPath(item.href);
            const isActive = selectedTabKey === item.key;
            if (item.key === 'contact') {
              const isHighlighted = isActive;
              return (
                <div key={item.key} ref={mobileContactMenuRef} className="flex w-full flex-col gap-2">
                  <button
                    type="button"
                    data-active={isHighlighted ? 'true' : 'false'}
                    aria-expanded={isMobileContactMenuOpen}
                    onClick={() => {
                      setSelectedTabKey('contact');
                      setIsMobileContactMenuOpen((prev) => !prev);
                    }}
                    className={`relative z-10 inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
                      isHighlighted
                        ? 'text-slate-950 dark:text-sky-100'
                        : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {t(locale, `nav.${item.key}`)}
                    <Chevron open={isMobileContactMenuOpen} />
                  </button>
                  <div
                    className={`flex flex-wrap gap-2 pl-2 ${isMobileContactMenuOpen ? 'block' : 'hidden'}`}
                  >
                    <Link
                      href={`/${locale}/contact?type=consulting`}
                      onClick={() => {
                        setSelectedTabKey('contact');
                        setIsMobileContactMenuOpen(false);
                      }}
                      className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-900 shadow-soft dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300"
                    >
                      {t(locale, 'nav.contactConsulting')}
                    </Link>
                    <Link
                      href={`/${locale}/contact?type=support`}
                      onClick={() => {
                        setSelectedTabKey('contact');
                        setIsMobileContactMenuOpen(false);
                      }}
                      className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 shadow-soft dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    >
                      {t(locale, 'nav.contactSupport')}
                    </Link>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.key}
                data-active={isActive ? 'true' : 'false'}
                className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out ${
                  isActive
                    ? 'text-slate-950 dark:text-sky-100'
                    : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
                href={fullPath}
                onClick={() => setSelectedTabKey(item.key)}
              >
                {t(locale, `nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
