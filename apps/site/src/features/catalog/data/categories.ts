import type { GarmentKind } from '../types';

export type Category = { slug: string; name: string; kinds: readonly GarmentKind[] };

/** دسته‌های رگال صفحه‌ی اول، به ترتیب نمایش */
export const categories: readonly Category[] = [
  { slug: 'sweatshirts', name: 'دورس', kinds: ['polo', 'half-zip', 'fit-shirt'] },
  { slug: 'hoodies', name: 'هودی', kinds: ['hoodie'] },
  { slug: 'trousers', name: 'شلوار', kinds: ['trouser'] },
  { slug: 'jackets-shirts', name: 'کاپشن و پیراهن', kinds: ['jacket', 'overshirt'] },
];
