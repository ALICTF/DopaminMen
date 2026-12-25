import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/json-ld';
import { departmentHref, departments } from '@/features/catalog';
import { CatalogPage } from '@/features/products/catalog-page/catalog-page';
import { listProducts } from '@/features/products/find-product';
import { collectionGraph } from '../../structured-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => departments.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return departments.find((department) => department.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const department = await find(props);
  return {
    title: `خرید عمده ${department.title}`,
    description: `${department.lead} فروش عمده به بوتیک‌ها، مستقیم از تولیدی دوپامین در مشهد.`,
    alternates: { canonical: departmentHref(department) },
  };
}

export default async function Page(props: Props) {
  const department = await find(props);
  const { title, garments, shirts } = department;
  return (
    <>
      <JsonLd
        data={collectionGraph(departmentHref(department), title, listProducts(garments, shirts))}
      />
      <CatalogPage department={department} />
    </>
  );
}
