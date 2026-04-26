import { BRAND_ASSETS, COMPANY_NAME, COMPANY_SHORT_NAME } from '@/lib/brand';
import { t } from '@/lib/i18n';

export default function Footer({ locale = 'vi' }: { locale?: string }) {
  return (
    <footer className="mt-10 border-t border-blue-700/70 bg-[#0b1f3a] bg-[radial-gradient(circle_at_12%_18%,rgba(96,165,250,0.22),transparent_28%),radial-gradient(circle_at_84%_22%,rgba(14,165,233,0.18),transparent_30%),linear-gradient(145deg,#071a33_0%,#123a68_52%,#1d4f8f_100%)] text-sm text-white/90 dark:border-slate-800/70 dark:bg-[radial-gradient(circle_at_12%_18%,rgba(96,165,250,0.16),transparent_28%),radial-gradient(circle_at_84%_22%,rgba(14,165,233,0.12),transparent_30%),linear-gradient(145deg,#020617_0%,#07111f_48%,#0f2747_100%)] dark:text-white/90">
      <div className="mx-auto w-[min(1180px,92vw)] py-12">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.8fr_0.8fr]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/30 bg-slate-950/20 p-6 shadow-[0_28px_70px_rgba(2,6,23,0.28)] backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-950/35 dark:shadow-[0_28px_70px_rgba(2,6,23,0.58)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-200/20 blur-3xl dark:bg-blue-500/10" />
            <div className="relative">
              <img
                src={BRAND_ASSETS.logoFull}
                alt={COMPANY_NAME}
                className="h-14 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-800/70"
              />
              <div className="mt-5 text-lg font-bold text-white drop-shadow-sm">{COMPANY_NAME}</div>
              <div className="mt-5 grid gap-2 font-semibold leading-6 text-white/90">
                <div>{t(locale, 'footer.address')}</div>
                <div>{t(locale, 'footer.emailLabel')}</div>
                <div>{t(locale, 'footer.hotline')}</div>
                <div>{t(locale, 'footer.worktime')}</div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-white/30 bg-slate-950/20 p-6 shadow-[0_28px_70px_rgba(2,6,23,0.28)] backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-950/35 dark:shadow-[0_28px_70px_rgba(2,6,23,0.58)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-200/20 blur-3xl dark:bg-blue-500/10" />
            <div className="relative">
              <div className="text-base font-bold text-sky-100 drop-shadow-sm">{t(locale, 'footer.linksTitle')}</div>
              <div className="mt-5 flex flex-col gap-3">
                <a className="font-semibold text-white/90 transition hover:text-white" href={`/${locale}/products`}>
                  {t(locale, 'footer.products')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href={`/${locale}/services`}>
                  {t(locale, 'footer.services')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href={`/${locale}/articles`}>
                  {t(locale, 'footer.articles')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href={`/${locale}/contact`}>
                  {t(locale, 'footer.contact')}
                </a>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-white/30 bg-slate-950/20 p-6 shadow-[0_28px_70px_rgba(2,6,23,0.28)] backdrop-blur-md dark:border-blue-400/20 dark:bg-slate-950/35 dark:shadow-[0_28px_70px_rgba(2,6,23,0.58)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-200/20 blur-3xl dark:bg-blue-500/10" />
            <div className="relative">
              <div className="text-base font-bold text-sky-100 drop-shadow-sm">{t(locale, 'footer.connectTitle')}</div>
              <div className="mt-5 flex flex-col gap-3">
                <a className="font-semibold text-white/90 transition hover:text-white" href="https://www.linkedin.com">
                  {t(locale, 'footer.linkedin')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href="https://www.facebook.com">
                  {t(locale, 'footer.facebook')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href="https://www.youtube.com">
                  {t(locale, 'footer.youtube')}
                </a>
                <a className="font-semibold text-white/90 transition hover:text-white" href="https://zalo.me">
                  {t(locale, 'footer.zalo')}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/18 pt-6 text-sm font-bold text-white dark:border-slate-700 dark:text-slate-200 md:text-base">
          <span>© 2026 {COMPANY_SHORT_NAME}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
