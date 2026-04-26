import type { Metadata } from 'next';
import { BRAND_ASSETS, COMPANY_NAME, COMPANY_SHORT_NAME } from '@/lib/brand';
import LoginForm from '@/components/LoginForm';
import { t } from '@/lib/i18n';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | Login`,
  description: `Admin login page for ${COMPANY_NAME}.`
};

export default function LoginPage({ params }: { params: { locale: string } }) {
  const { locale } = params;

  return (
    <main className="min-h-screen bg-sky-50/60 dark:bg-slate-950">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <div className="relative hidden overflow-hidden lg:block">
          <div className="absolute inset-0">
            <div
              className="login-slide"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop)'
              }}
            />
            <div
              className="login-slide"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop)'
              }}
            />
            <div
              className="login-slide"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2000&auto=format&fit=crop)'
              }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/85 via-slate-900/30 to-transparent" />
          <div className="absolute bottom-10 left-10 max-w-sm text-white animate-float">
            <div className="text-xs font-semibold uppercase tracking-widest text-sky-200">
              {t(locale, 'login.badge')}
            </div>
            <h1 className="mt-3 text-3xl font-semibold">{t(locale, 'login.imageTitle')}</h1>
            <p className="mt-2 text-sm text-sky-100/90">{t(locale, 'login.imageDesc')}</p>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-lg overflow-hidden rounded-[30px] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,250,252,0.94))] shadow-[0_24px_60px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/5 backdrop-blur dark:border-slate-800/70 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.92))] dark:ring-white/5">
            <div className="h-1.5 bg-gradient-to-r from-sky-500 via-blue-600 to-cyan-500" />
            <div className="flex flex-col items-center text-center">
              <img
                src={BRAND_ASSETS.logoFull}
                alt={COMPANY_NAME}
                className="mt-7 h-14 w-auto rounded-xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-700 dark:bg-slate-950"
              />
              <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {t(locale, 'login.title')}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                {t(locale, 'login.subtitle')}
              </p>
            </div>
            <LoginForm locale={locale} />
          </div>
        </div>
      </div>
    </main>
  );
}
