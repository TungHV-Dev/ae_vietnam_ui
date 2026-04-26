import './globals.css';
import type { Metadata } from 'next';
import { BRAND_ASSETS, COMPANY_DESCRIPTION, COMPANY_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: COMPANY_NAME,
  description: COMPANY_DESCRIPTION,
  icons: {
    icon: [{ url: BRAND_ASSETS.logoCompact, type: 'image/jpeg' }],
    shortcut: [BRAND_ASSETS.logoCompact],
    apple: [{ url: BRAND_ASSETS.logoCompact, type: 'image/jpeg' }]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
