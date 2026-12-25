import type { NamedShirt } from '../types';

export const namedShirts: readonly NamedShirt[] = [
  {
    id: 'arash',
    name: 'آرش',
    look: 'آستین‌کوتاه، بنفش',
    tone: 'red',
    fabric: 'ابروبادی',
    sizes: '۴۰ تا ۵۰',
  },
  {
    id: 'jacob',
    name: 'ژاکوب',
    look: 'آستین‌بلند، سفید راه‌راه',
    tone: 'light',
    fabric: 'تنسی',
    sizes: '۴۰ تا ۴۸',
  },
  {
    id: 'arsham',
    name: 'آرشام',
    look: 'آستین‌بلند، سبز ماچا',
    tone: 'green',
    fabric: 'سوفیا',
    sizes: '۴۰ تا ۴۸',
  },
  {
    id: 'arad',
    name: 'آراد',
    look: 'آستین‌کوتاه، مشکی',
    tone: 'dark',
    fabric: 'جیرابی',
    sizes: '۴۰ تا ۴۶',
  },
  {
    id: 'parand',
    name: 'پرند',
    look: 'آستین‌بلند، آبی راه‌راه',
    tone: 'blue',
    fabric: 'تترون',
    sizes: '۴۰ تا ۴۸',
  },
  {
    id: 'hoorash',
    name: 'هورش',
    look: 'آستین‌بلند، آبی روشن',
    tone: 'blue',
    fabric: 'غزاع',
    sizes: '۴۰ تا ۴۸',
  },
  {
    id: 'mahan',
    name: 'ماهان',
    look: 'آستین‌بلند، مشکی',
    tone: 'dark',
    fabric: 'سوفیا ژاکارد',
    sizes: '۴۲ تا ۵۲',
  },
  { id: 'kasra', name: 'کسرا', look: 'آستین‌کوتاه، قهوه‌ای', tone: 'brown', sizes: '۱ و ۲' },
];

export const shirtSlug = ({ id }: Pick<NamedShirt, 'id'>) => `${id}-shirt`;
export const shirtHref = (shirt: Pick<NamedShirt, 'id'>) => `/product/${shirtSlug(shirt)}`;
