import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/json-ld';
import { site } from '@/config/site';
import { otherColorsOf, shirtFactsOf } from '@/features/catalog';
import { garmentPhotos, shirtPhotos } from '@/features/catalog/data/gallery';
import { findProduct, productSlugs } from '@/features/products/find-product';
import { GarmentPage } from '@/features/products/garment-page/garment-page';
import { ShirtPage } from '@/features/products/shirt-page/shirt-page';
import { productGraph } from '../../structured-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => productSlugs.map((slug) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return { slug, product: findProduct(slug) ?? notFound() };
};

const sentences = (...parts: (string | false | undefined)[]) =>
  `${parts.filter(Boolean).join('. ')}.`;
const file = (src: string) => `${src}-640.webp`;
const ASK = 'فروش عمده به بوتیک‌ها و آنلاین‌شاپ‌ها؛ قیمت و موجودی با استعلام';

/** نام، توضیح و عکس محصول، برای متادیتا و داده‌ی ساختاریافته */
function describe({ slug, product }: Awaited<ReturnType<typeof find>>) {
  const url = `/product/${slug}`;
  if ('shirt' in product) {
    const { id, name, look, fabric, sizes } = product.shirt;
    const { colors = [], sizeCount, length, minimum } = shirtFactsOf(id);
    const sizing = sizeCount ? `${sizes}، در ${sizeCount}` : sizes;
    return {
      url,
      name: `پیراهن مردانه‌ی ${name}`,
      description: sentences(
        `پیراهن ${name}؛ ${look}`,
        fabric && `پارچه: ${fabric}`,
        `سایزبندی: ${sizing}`,
        colors.length > 0 && `رنگ‌بندی: ${colors.join('، ')}`,
        ASK,
      ),
      images: [`/images/lookbook/${id}`, ...shirtPhotos(product.shirt).map(({ src }) => src)].map(
        file,
      ),
      colors,
      material: fabric,
      sizes: sizing,
      length,
      minimum,
    };
  }
  const { name, detail, fabric, sizes, pack } = product.colors[0]!;
  const colors = [...product.colors.map(({ color }) => color), ...otherColorsOf(slug)];
  return {
    url,
    // کلمه‌ی اول نام، نوع لباس است: «دورس پلوشرت» ← «دورس مردانه‌ی پلوشرت»
    name: name.replace(/^\S+/, '$& مردانه‌ی'),
    description: sentences(
      `${name}؛ ${detail}`,
      fabric && `پارچه: ${fabric}`,
      sizes && `سایزبندی: ${sizes}`,
      pack && `پک: ${pack}`,
      `رنگ‌بندی: ${colors.join('، ')}`,
      ASK,
    ),
    images: product.colors
      .flatMap((item) => [
        `/images/garments/${item.id}`,
        ...garmentPhotos(item).map(({ src }) => src),
      ])
      .filter((src, index, all) => all.indexOf(src) === index)
      .map(file),
    colors,
    material: fabric,
    sizes,
    pack,
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, description, url, images } = describe(await find(props));
  return {
    title: `خرید عمده ${name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: site.brandName,
      locale: 'fa_IR',
      title: name,
      description,
      url,
      images: [{ url: images[0]!, alt: name }],
    },
  };
}

export default async function Page(props: Props) {
  const found = await find(props);
  const { product } = found;
  return (
    <>
      <JsonLd data={productGraph(describe(found))} />
      {'shirt' in product ? (
        <ShirtPage shirt={product.shirt} />
      ) : (
        <GarmentPage colors={product.colors} />
      )}
    </>
  );
}
