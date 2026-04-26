'use client';

import { useMemo, useState } from 'react';
import ArticleList from '@/components/ArticleList';
import Pagination from '@/components/Pagination';
import { getArticles } from '@/lib/data';
import { t } from '@/lib/i18n';

const PAGE_SIZE = 6;

export default function ArticlesClient({ locale }: { locale: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const set = new Set(getArticles(locale).map((item) => item.category));
    return ['all', ...Array.from(set)];
  }, [locale]);

  const filtered = useMemo(() => {
    let items = getArticles(locale).filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    if (category !== 'all') {
      items = items.filter((item) => item.category === category);
    }
    return items;
  }, [query, locale, category]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="mb-5 grid gap-3 md:grid-cols-[1.2fr_0.6fr]">
        <input
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
          placeholder={t(locale, 'pages.articles.search')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <div className="relative">
          <select
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? t(locale, 'pages.articles.all') : cat}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-300">
            ▾
          </span>
        </div>
      </div>

      <ArticleList items={paged} locale={locale} />
      <Pagination page={page} totalPages={totalPages} onPage={setPage} />
    </div>
  );
}
