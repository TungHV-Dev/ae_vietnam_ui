import type { Metadata } from 'next';
import { COMPANY_SHORT_NAME } from '@/lib/brand';
import ProductsClient from '@/components/ProductsClient';

export const metadata: Metadata = {
  title: `${COMPANY_SHORT_NAME} | San pham`,
  description: 'Danh muc thiet bi dien - dien tu - tu dong hoa va AI chinh hang.'
};

export default function ProductsPage({ params }: { params: { locale: string } }) {
  return <ProductsClient locale={params.locale} />;
}
