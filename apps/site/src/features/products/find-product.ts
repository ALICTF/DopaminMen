import {
  colorsOf,
  type Garment,
  garments,
  type NamedShirt,
  namedShirts,
  shirtHref,
} from '@/features/catalog';

const models = [...new Set(garments.map(({ model }) => model))];
const slugOf = (href: string) => href.slice('/product/'.length);

export const productSlugs = [...models, ...namedShirts.map((shirt) => slugOf(shirtHref(shirt)))];

/** نشانی یا مدلی با چند رنگ است، یا پیراهنی که اسم دارد */
export function findProduct(
  slug: string,
): { colors: readonly Garment[] } | { shirt: NamedShirt } | undefined {
  const colors = colorsOf(slug);
  if (colors.length) return { colors };
  const shirt = namedShirts.find((item) => slugOf(shirtHref(item)) === slug);
  return shirt ? { shirt } : undefined;
}

/** لباس‌های یک فهرست، به ترتیب نمایش: هر مدل یک بار، بعد پیراهن‌های اسم‌دار */
export function listProducts(list: readonly Garment[], shirts: readonly NamedShirt[]) {
  const seen = new Map(list.map(({ model, name }) => [model, name]));
  return [
    ...[...seen].map(([model, name]) => ({ name, href: `/product/${model}` })),
    ...shirts.map((shirt) => ({ name: `پیراهن ${shirt.name}`, href: shirtHref(shirt) })),
  ];
}
