import {
  codeOf,
  type Garment,
  garments,
  departmentOf,
  namedShirts,
  shirtHref,
  shirtSlug,
} from '@/features/catalog';
import { normalize } from '@/lib/normalize';

export type Hit = { slug: string; name: string; note: string; href: string; image: string };

const models = [...new Map(garments.map((item) => [item.model, item])).keys()];

const garmentHit = (item: Garment): Hit => ({
  slug: item.model,
  name: item.name,
  note: item.color,
  href: `/product/${item.model}#${item.id}`,
  image: `/images/garments/${item.id}`,
});

const index = [
  ...models.map((model) => {
    const colors = garments.filter((item) => item.model === model);
    const { name, fabric } = colors[0]!;
    const common = normalize(
      [name, fabric, departmentOf(colors[0]!).name, codeOf(model)].join(' '),
    );
    // اگر اسم رنگ هم نوشته شده باشد، همان رنگ نشان داده می‌شود
    const options = colors.map((item) => ({ hit: garmentHit(item), color: normalize(item.color) }));
    return { common, options };
  }),
  ...namedShirts.map((shirt) => ({
    common: normalize(
      ['پیراهن', shirt.name, shirt.look, shirt.fabric, codeOf(shirtSlug(shirt))].join(' '),
    ),
    options: [
      {
        color: '',
        hit: {
          slug: shirtSlug(shirt),
          name: `پیراهن ${shirt.name}`,
          note: shirt.look,
          href: shirtHref(shirt),
          image: `/images/lookbook/${shirt.id}`,
        },
      },
    ],
  })),
];

/** هر واژه باید در نام، جنس، دسته، کد یا رنگ محصول باشد. */
export function search(query: string): Hit[] {
  const words = query
    .split(/[\s\u200c]+/)
    .map(normalize)
    .filter(Boolean);
  if (!words.length) return [];
  return index.flatMap(({ common, options }) => {
    const found = options.find(({ color }) =>
      words.every((word) => common.includes(word) || color.includes(word)),
    );
    // «پلو شرت» و «dp 101» هم با فاصله پیدا شوند
    return found?.hit ?? (common.includes(normalize(query)) ? options[0]!.hit : []);
  });
}
