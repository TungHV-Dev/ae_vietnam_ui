import type { Metadata } from 'next';
import { COMPANY_SHORT_NAME } from '@/lib/brand';
import SectionTitle from '@/components/SectionTitle';
import ArticlesClient from '@/components/ArticlesClient';
import { getArticles } from '@/lib/data';
import { t } from '@/lib/i18n';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | Bai viet ky thuat`,
  description: 'Chia se kien thuc ve dien - dien tu - tu dong hoa - AI.'
};

export default function ArticlesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const all = getArticles(locale);
  const featuredMain = all[0];
  const featuredSide = all.slice(1, 5);

  return (
    <main className="py-10">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionTitle
          title={t(locale, 'pages.articles.title')}
          desc={t(locale, 'pages.articles.desc')}
        />

        <div className="mb-4 flex items-center justify-between">
          <div className="text-md font-bold pr-3 text-slate-700 dark:text-slate-200">
            {t(locale, 'pages.articles.latestBlock')}
          </div>
          <div className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800/80" />
        </div>

        <div className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {featuredMain ? (
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
              <div
                className="aspect-[4/3] w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${featuredMain.image})` }}
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                    {t(locale, 'pages.articles.newest')}
                  </span>
                  <span className="rounded-full bg-sky-100 px-2 py-1 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                    {featuredMain.category}
                  </span>
                  <span>{featuredMain.date}</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {featuredMain.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{featuredMain.excerpt}</p>
                <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300">
                  {t(locale, 'pages.articles.readMore')}
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4">
            {featuredSide.map((article) => (
              <div
                key={article.id}
                className="grid grid-cols-[150px_1fr] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800/70 dark:bg-slate-900"
              >
                <div
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${article.image})` }}
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="rounded-full bg-sky-100 px-2 py-1 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {article.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{article.excerpt}</p>
                  <button className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300">
                    {t(locale, 'pages.articles.readMore')}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                      <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <div className="text-md font-bold pr-3 text-slate-700 dark:text-slate-200">
            {t(locale, 'pages.articles.allBlock')}
          </div>
          <div className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800/80" />
        </div>

        <ArticlesClient locale={locale} />
      </div>
    </main>
  );
}
