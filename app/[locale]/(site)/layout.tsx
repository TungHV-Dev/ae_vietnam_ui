import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import ContactFloat from '@/components/ContactFloat';

export default function SiteLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  return (
    <div>
      <Navbar locale={locale} />
      {children}
      <Footer locale={locale} />
      <ContactFloat />
      <BackToTop />
    </div>
  );
}
