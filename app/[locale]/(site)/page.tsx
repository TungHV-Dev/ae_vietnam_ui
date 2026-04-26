import type { Metadata } from 'next';
import { COMPANY_SHORT_NAME } from '@/lib/brand';
import HeroSlider from '@/components/HeroSlider';
import SectionTitle from '@/components/SectionTitle';
import HomeServicesAccordion from '@/components/HomeServicesAccordion';
import { t } from '@/lib/i18n';
import { partners, getCoreCapabilities, getServices } from '@/lib/data';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | Trang chu`,
  description: 'Cong ty tu van, thiet ke giai phap dien - dien tu - tu dong hoa - AI va cung cap thiet bi cong nghiep.'
};

export default function HomePage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const coreCapabilities = getCoreCapabilities(locale);
  const services = getServices(locale);
  const primaryService = services[0];
  const serviceHighlights = t(locale, 'homeServices.highlights') as string[][];
  const serviceAccordionItems = services.map((service, index) => ({
    ...service,
    highlights: serviceHighlights[index] || []
  }));

  return (
    <main>
      <section className="relative py-8">
        <div className="mx-auto w-[min(1400px,92vw)]">
          <div className="relative h-[80vh] overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
            <HeroSlider />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto w-[min(1180px,92vw)] px-6 md:px-12">
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full bg-blue-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-100">
                    Engineering Studio
                  </span>
                  <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                    {t(locale, 'hero.title')}
                  </h1>
                  <p className="mt-4 text-lg text-blue-100/90">{t(locale, 'hero.subtitle')}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`/${locale}/contact?type=consulting`}
                      className="rounded-full bg-gradient-to-r from-blue-600 to-blue-400 px-5 py-3 text-sm font-semibold text-white shadow-soft"
                    >
                      {t(locale, 'hero.ctaPrimary')}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid w-[min(1180px,92vw)] items-start gap-8 lg:grid-cols-2">
          <div>
            <SectionTitle title={t(locale, 'sections.about')} desc={t(locale, 'sections.aboutDesc')} underline />
            <div>
              <p className="max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg md:leading-9">
                {t(locale, 'aboutHome.desc')}
              </p>
              <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="border-r border-slate-200 p-4 last:border-r-0 dark:border-slate-800">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                      {t(locale, `aboutHome.stat${item}Value`)}
                    </div>
                    <div className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">
                      {t(locale, `aboutHome.stat${item}Label`)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5 shadow-soft dark:border-blue-500/10 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30">
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-500/10" />
            <div className="relative grid content-start gap-3">
              {['point1', 'point2', 'point3', 'point4', 'point5'].map((key) => (
                <div
                  key={key}
                  className="flex gap-3 rounded-2xl border border-white/80 bg-white/82 p-4 shadow-[0_10px_24px_rgba(37,99,235,0.08)] dark:border-slate-800/70 dark:bg-slate-950/72"
                >
                  <span className="mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-blue-600 text-white shadow-soft">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.5 8.2L6.6 11.2L12.8 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100 md:text-base">
                    {t(locale, `aboutHome.${key}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-16">
        <div className="mx-auto grid w-[min(1180px,92vw)] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative">
            <div className="pointer-events-none absolute -left-56 -top-32 h-[520px] w-[520px] rounded-full bg-slate-100/80 dark:bg-slate-900/70" />
            <div className="relative">
              <h2 className="max-w-3xl text-3xl font-bold leading-tight text-slate-900 dark:text-slate-100 md:text-4xl">
                {t(locale, 'sections.core')}
              </h2>
              <div className="mt-3 h-1 w-40 rounded-full bg-blue-600" />
              <p className="mt-8 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
                {t(locale, 'sections.coreDesc')} {coreCapabilities[0]?.desc} {coreCapabilities[1]?.desc}
              </p>
              <div className="mt-7 grid max-w-3xl gap-3 sm:grid-cols-2">
                {coreCapabilities.slice(0, 4).map((cap) => (
                  <div key={cap.title} className="flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                    <span>{cap.title}</span>
                  </div>
                ))}
              </div>
              <a
                href={`/${locale}/services`}
                className="mt-9 inline-flex items-center gap-4 text-base font-semibold text-blue-600 dark:text-blue-300"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-soft">
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10H15M11 6L15 10L11 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {t(locale, 'labels.viewDetail')}
              </a>
            </div>
          </div>

          <div className="relative min-h-[320px] md:min-h-[430px]">
            <div
              className="absolute bottom-0 left-0 z-10 h-[72%] w-[52%] overflow-hidden rounded-tl-[56px] border-[8px] border-white bg-cover bg-center shadow-soft [clip-path:polygon(16%_0,100%_0,84%_100%,0_100%)] dark:border-slate-950"
              style={{ backgroundImage: `url(${coreCapabilities[0]?.image})` }}
            />
            <div
              className="absolute bottom-0 right-0 h-full w-[66%] overflow-hidden rounded-tr-[72px] border-[8px] border-white bg-cover bg-center shadow-soft [clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)] dark:border-slate-950"
              style={{ backgroundImage: `url(${coreCapabilities[1]?.image})` }}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionTitle title={t(locale, 'sections.services')} desc={t(locale, 'sections.servicesDesc')} underline />
          <div className="grid items-start gap-8 lg:grid-cols-[0.78fr_1.8fr]">
            <div className="relative min-h-[390px] overflow-hidden rounded-[36px] rounded-br-[110px] bg-[#03112d] text-white shadow-soft md:min-h-[460px]">
              <div
                className="absolute inset-x-6 bottom-6 h-[44%] rounded-[28px] rounded-br-[78px] bg-cover bg-center opacity-80"
                style={{ backgroundImage: `url(${primaryService.image})` }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_58%,rgba(37,99,235,0.35),transparent_34%),linear-gradient(180deg,rgba(3,17,45,0.98),rgba(6,43,132,0.84))]" />
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(0deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:100%_34px]" />
              <div className="relative flex h-full min-h-[390px] flex-col justify-center px-8 py-8 md:min-h-[460px] md:px-10">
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

            <HomeServicesAccordion
              items={serviceAccordionItems}
              detailLabel={t(locale, 'labels.viewDetail')}
              detailHref={`/${locale}/services`}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto w-[min(1180px,92vw)]">
          <SectionTitle title={t(locale, 'sections.partners')} desc={t(locale, 'sections.partnersDesc')} underline />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {partners.map((partner, index) => (
              <div
                key={partner.name}
                className={`group relative flex h-28 items-center justify-center overflow-hidden border border-sky-200/80 bg-white/78 p-4 shadow-[0_16px_34px_rgba(37,99,235,0.12)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white/92 hover:shadow-[0_26px_54px_rgba(37,99,235,0.2)] dark:border-blue-400/20 dark:bg-slate-900/70 dark:hover:border-blue-400/40 ${
                  index % 2 === 0
                    ? 'rounded-[24px] rounded-br-[52px]'
                    : 'rounded-[24px] rounded-tl-[52px]'
                }`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(59,130,246,0.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.92),rgba(219,234,254,0.68)_54%,rgba(191,219,254,0.5))] dark:bg-[radial-gradient(circle_at_72%_18%,rgba(96,165,250,0.14),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.78),rgba(30,41,59,0.62)_54%,rgba(30,64,175,0.28))]" />
                <div className="pointer-events-none absolute -right-14 -top-14 h-32 w-32 rounded-full bg-blue-200/34 blur-3xl transition group-hover:bg-blue-300/42 dark:bg-blue-400/8 dark:group-hover:bg-blue-400/14" />
                <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white/80 dark:bg-white/10" />
                <div className="pointer-events-none absolute inset-x-6 bottom-0 h-1 rounded-full bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-70" />
                <div
                  className={`relative flex h-full w-full items-center justify-center border border-white/70 bg-white/94 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_12px_26px_rgba(2,6,23,0.16)] transition duration-300 group-hover:scale-[1.03] dark:border-white/10 dark:bg-white/90 ${
                    index % 2 === 0
                      ? 'rounded-[20px] rounded-br-[40px]'
                      : 'rounded-[20px] rounded-tl-[40px]'
                  }`}
                >
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="max-h-12 max-w-[82%] object-contain drop-shadow-sm transition duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
