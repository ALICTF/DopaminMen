import type { Garment, GarmentKind, NamedShirt } from '../types';
import { garments } from './garments';
import { namedShirts } from './shirts';

/** دسته‌ای که صفحه‌ی خودش را دارد */
export type Department = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  garments: readonly Garment[];
  shirts: readonly NamedShirt[];
};

const of = (...kinds: GarmentKind[]) => garments.filter(({ kind }) => kinds.includes(kind));

export const departments: readonly Department[] = [
  {
    slug: 'sweatshirts',
    name: 'دورس',
    title: 'دورس و فیت‌شرت مردانه',
    lead: 'دورس پلوشرت و نیم‌زیپ با پارچه‌ی سه‌نخ ماکان درجه یک؛ از مدل‌های پرفروش پاییز و زمستان. فیت‌شرت یقه‌گرد هم در پک ۴ عددی، در همین دسته است.',
    garments: of('polo', 'half-zip', 'fit-shirt'),
    shirts: [],
  },
  {
    slug: 'hoodies',
    name: 'هودی',
    title: 'هودی مردانه',
    lead: 'هودی دوپامین با پارچه‌ی سه‌نخ ماکان درجه یک و هودی ترکیبی با نمای لایه‌ای، برای تکمیل کالکشن زمستانی فروشگاه شما.',
    garments: of('hoodie'),
    shirts: [],
  },
  {
    slug: 'shirts',
    name: 'پیراهن',
    title: 'پیراهن مردانه',
    lead: 'پیراهن مردانه‌ی آستین‌کوتاه و آستین‌بلند، ساده و راه‌راه، و پیراهن لامر دو جیب. برای قیمت همکاری و موجودی، اسم پیراهن را بفرستید.',
    garments: of('overshirt'),
    shirts: namedShirts,
  },
  {
    slug: 'trousers',
    name: 'شلوار',
    title: 'شلوار مردانه',
    lead: 'شلوار مخمل کبریتی، فوتر گرم‌بالا، نیم‌بگ یراق‌دار و تورینو پاگون‌دار، برای تنوع رگال شلوار فروشگاهتان.',
    garments: of('trouser'),
    shirts: [],
  },
  {
    slug: 'jackets',
    name: 'کاپشن',
    title: 'کاپشن و ترنچ‌کت مردانه',
    lead: 'کاپشن لامر با یقه‌ی ایستاده، زیپ سرتاسری فلزی و آستر درجه یک، و ترنچ‌کت لامر چهار دکمه، برای ویترین فصل سرد.',
    garments: of('jacket'),
    shirts: [],
  },
];

export const departmentHref = ({ slug }: Pick<Department, 'slug'>) => `/category/${slug}`;

export const departmentOf = (item: Garment | NamedShirt) =>
  departments.find((one) =>
    'kind' in item ? one.garments.includes(item) : one.shirts.includes(item),
  )!;
