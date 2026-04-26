import type { ArticleItem } from '@/lib/data';

import { t } from '@/lib/i18n';

export default function ArticleList({
  items,
  locale
}: {
  items: ArticleItem[];
  locale: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((article) => (
        <div
          key={article.id}
          className="grid grid-cols-[180px_1fr] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800/70 dark:bg-slate-900"
        >
          <div
            className="order-2 h-full w-full bg-cover bg-center md:order-none"
            style={{ backgroundImage: `url(${article.image})` }}
          />
          <div className="order-1 p-4 md:order-none">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span className="rounded-full bg-sky-100 px-2 py-0.5 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                {article.category}
              </span>
              <span>{article.date}</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">{article.title}</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{article.excerpt}</p>
            <button className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300">
              {t(locale, 'pages.articles.readMore')}
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
