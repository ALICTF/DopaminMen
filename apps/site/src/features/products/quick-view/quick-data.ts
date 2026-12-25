import { otherColorsOf, type Photo, shirtFactsOf } from '@/features/catalog';
import { garmentPhotos, shirtPhotos } from '@/features/catalog/data/gallery';
import { findProduct } from '../find-product';

export type QuickData = {
  /** عکس‌های هر رنگ؛ پیراهن اسم‌دار یک کلید دارد */
  photos: Record<string, Photo[]>;
  colors: readonly string[];
};

/** بخشی از مشخصات که به کد مرورگر نمی‌رود و با باز شدن نمای سریع خوانده می‌شود */
export function quickDataOf(slug: string): QuickData | undefined {
  const product = findProduct(slug);
  if (!product) return;
  if ('shirt' in product) {
    const { shirt } = product;
    return {
      photos: { [shirt.id]: shirtPhotos(shirt) },
      colors: shirtFactsOf(shirt.id).colors ?? [],
    };
  }
  return {
    photos: Object.fromEntries(product.colors.map((item) => [item.id, garmentPhotos(item)])),
    colors: otherColorsOf(slug),
  };
}
