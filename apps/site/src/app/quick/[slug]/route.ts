import { productSlugs } from '@/features/products/find-product';
import { quickDataOf } from '@/features/products/quick-view/quick-data';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => productSlugs.map((slug) => ({ slug }));

/** عکس‌ها و رنگ‌های یک محصول، برای نمای سریع */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  return Response.json(quickDataOf((await params).slug));
}
