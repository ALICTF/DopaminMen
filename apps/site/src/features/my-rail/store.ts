'use client';

import { type Garment, findGarment } from '@/features/catalog';
import { createSavedList } from '@/lib/saved-list';

const list = createSavedList<Garment['id']>('dopamine:my-rail', (id) => findGarment(id)?.id);

export const useMyRail = list.use;
export const addToRail = list.add;
export const removeFromRail = list.remove;
