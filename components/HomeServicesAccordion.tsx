'use client';

import { useState } from 'react';
import type { ServiceItem } from '@/lib/data';

type HomeServiceItem = ServiceItem & {
  highlights: string[];
};

export default function HomeServicesAccordion({
  items,
  detailLabel,
  detailHref
}: {
  items: HomeServiceItem[];
  detailLabel: string;
  detailHref: string;
}) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article key={item.title}>
            <button
              type="button"
              className="flex w-full items-center gap-4 py-3 text-left md:py-3.5"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L4 7.5L12 12L20 7.5L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4 12L12 16.5L20 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4 16.5L12 21L20 16.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="min-w-0 flex-1 text-lg font-bold leading-snug text-slate-800 dark:text-slate-100 md:text-xl">
                {item.title}
              </span>
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-blue-600 transition dark:text-blue-300">
                <svg
                  className={isOpen ? 'h-5 w-5 rotate-180 transition' : 'h-5 w-5 transition'}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5.2 7.2a1 1 0 0 1 1.4 0L10 10.6l3.4-3.4a1 1 0 1 1 1.4 1.4l-4.1 4.1a1 1 0 0 1-1.4 0L5.2 8.6a1 1 0 0 1 0-1.4Z" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div className="pb-5 pl-14 md:pb-6">
                <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
                  {item.desc}
                </p>
                <div className="mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100 md:text-base">
                      <span className="h-1.5 w-1.5 flex-none border border-slate-500 dark:border-slate-400" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={detailHref}
                  className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-blue-600 dark:text-blue-300 md:text-base"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-soft">
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10H15M11 6L15 10L11 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {detailLabel}
                </a>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
