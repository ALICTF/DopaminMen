'use client';

import { colorsOf, namedShirts, shirtSlug } from '@/features/catalog';
import { createSavedList } from '@/lib/saved-list';

const known = (slug: string) =>
  colorsOf(slug).length > 0 || namedShirts.some((shirt) => shirtSlug(shirt) === slug);

/** علاقه‌مندی‌ها با نشانی محصول نگه داشته می‌شوند، نه با رنگ */
const list = createSavedList<string>('dopamine:favorites', (slug) =>
  known(slug) ? slug : undefined,
);

export const useFavorites = list.use;
export const addFavorite = (slug: string) => list.add([slug]);
export const removeFavorite = list.remove;
