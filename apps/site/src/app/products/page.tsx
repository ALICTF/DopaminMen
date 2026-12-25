import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { garments, namedShirts } from '@/features/catalog';
import { CatalogPage } from '@/features/products/catalog-page/catalog-page';
import { listProducts } from '@/features/products/find-product';
import { collectionGraph } from '../structured-data';

const TITLE = 'خرید عمده لباس مردانه، همه‌ی مدل‌ها';

export const metadata: Metadata = {
  title: TITLE,
  description:
    'دورس، هودی، پیراهن، شلوار و کاپشن مردانه‌ی دوپامین با رنگ‌بندی، پارچه و سایز هر مدل، برای خرید عمده‌ی بوتیک‌ها.',
  alternates: { canonical: '/products' },
};

export default function Page() {
  return (
    <>
      <JsonLd data={collectionGraph('/products', TITLE, listProducts(garments, namedShirts))} />
      <CatalogPage />
    </>
  );
}
