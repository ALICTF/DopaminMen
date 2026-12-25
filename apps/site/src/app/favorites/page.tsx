import type { Metadata } from 'next';
import { FavoritesPage } from '@/features/products/favorites-page/favorites-page';

export const metadata: Metadata = {
  title: 'علاقه‌مندی‌ها',
  // فهرست شخصی است و برای گوگل چیزی ندارد
  robots: { index: false, follow: true },
  alternates: { canonical: '/favorites' },
};

export default FavoritesPage;
