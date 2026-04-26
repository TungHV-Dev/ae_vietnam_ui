import type { Metadata } from 'next';
import { COMPANY_SHORT_NAME } from '@/lib/brand';
import { getServices } from '@/lib/data';
import { t } from '@/lib/i18n';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | Dich vu`,
  description: 'Dich vu tu van, thiet ke he thong dien - dien tu - tu dong hoa - AI tron goi.'
};

export default function ServicesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const services = getServices(locale);
  const primaryService = services[0];
  const serviceHighlights = t(locale, 'homeServices.highlights') as string[][];

  return (
    <main className="py-10">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <div className="mb-10">
          <h1 className="text-2xl font-bold leading-tight text-slate-900 dark:text-slate-100 md:text-[28px]">
            {t(locale, 'pages.services.title')}
          </h1>
          <p className="mt-4 max-w-3xl text-slate-500 dark:text-slate-400">
            {t(locale, 'pages.services.desc')}
          </p>
        </div>

        <section className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.65fr]">
          <div className="sticky top-28 overflow-hidden rounded-[36px] rounded-br-[120px] bg-[#03112d] text-white shadow-soft">
            <div className="relative min-h-[460px]">
              <div
                className="absolute inset-x-6 bottom-6 h-[45%] rounded-[28px] rounded-br-[84px] bg-cover bg-center opacity-80"
                style={{ backgroundImage: `url(${primaryService.image})` }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_58%,rgba(37,99,235,0.35),transparent_34%),linear-gradient(180deg,rgba(3,17,45,0.98),rgba(6,43,132,0.84))]" />
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(0deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:100%_34px]" />
              <div className="relative flex min-h-[460px] flex-col justify-center px-8 py-10 md:px-10">
                <p className="text-base font-semibold text-blue-100 md:text-lg">
                  {t(locale, 'homeServices.visualPrefix')}
                </p>
                <p className="mt-3 text-5xl font-bold leading-none md:text-6xl">
                  50+
                </p>
                <p className="mt-4 text-xl font-bold leading-tight md:text-2xl">
                  {t(locale, 'sections.services')}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {services.map((item, index) => (
              <article
                key={item.title}
                className="group grid gap-5 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_48px_rgba(37,99,235,0.16)] dark:border-slate-800/70 dark:bg-slate-900 md:grid-cols-[220px_1fr]"
              >
                <div
                  className="min-h-[180px] rounded-[22px] bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="flex flex-col justify-center p-1 md:p-2">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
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
                    <div className="min-w-0">
                      <h2 className="text-xl font-bold leading-tight text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h2>
                      <div className="mt-3 h-1 w-24 rounded-full bg-blue-600" />
                      <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400 md:text-base">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {(serviceHighlights[index] || []).slice(0, 4).map((highlight) => (
                      <div key={highlight} className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                        <span className="h-1.5 w-1.5 flex-none rounded-full bg-blue-600" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`/${locale}/contact?type=consulting`}
                    className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-400 px-4 py-2 text-sm font-semibold text-white shadow-soft"
                  >
                    {t(locale, 'labels.contact')}
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10H15M11 6L15 10L11 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
