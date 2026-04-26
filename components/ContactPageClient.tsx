'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import ContactForm from '@/components/ContactForm';
import { t } from '@/lib/i18n';

export default function ContactPageClient({ locale }: { locale: string }) {
  const searchParams = useSearchParams();
  const formType = searchParams.get('type') === 'support' ? 'support' : 'consulting';

  return (
    <>
      <div className="mb-6 rounded-[28px] border border-slate-200 bg-white/90 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
        <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          {t(locale, 'contact.formSwitcherTitle')}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/${locale}/contact?type=consulting`}
            className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold transition ${
              formType === 'consulting'
                ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-soft'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {t(locale, 'contact.consultingTab')}
          </Link>
          <Link
            href={`/${locale}/contact?type=support`}
            className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold transition ${
              formType === 'support'
                ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-soft'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {t(locale, 'contact.supportTab')}
          </Link>
        </div>
      </div>
      <div className="rounded-[28px] border border-slate-200 bg-white/90 p-8 shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
        <ContactForm key={formType} locale={locale} type={formType} />
      </div>
    </>
  );
}
