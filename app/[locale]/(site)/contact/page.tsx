import { Suspense } from 'react';
import type { Metadata } from 'next';
import { COMPANY_NAME, COMPANY_SHORT_NAME } from '@/lib/brand';
import ContactPageClient from '@/components/ContactPageClient';
import SectionTitle from '@/components/SectionTitle';
import { t } from '@/lib/i18n';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | Lien he`,
  description: `Lien he ${COMPANY_NAME} de duoc tu van giai phap cong nghe va thiet bi.`
};

export default function ContactPage({ params }: { params: { locale: string } }) {
  const { locale } = params;

  return (
    <main className="py-10">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <SectionTitle title={t(locale, 'pages.contact.title')} desc={t(locale, 'pages.contact.desc')} />
        <Suspense
          fallback={
            <div className="rounded-[28px] border border-slate-200 bg-white/90 p-8 shadow-soft dark:border-slate-800/70 dark:bg-slate-900" />
          }
        >
          <ContactPageClient locale={locale} />
        </Suspense>
      </div>
    </main>
  );
}
