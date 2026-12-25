import { Breadcrumb } from '@/components/page-head/page-head';
import {
  departmentHref,
  departmentOf,
  type Garment,
  garmentHref,
  garments,
  isTrouser,
  otherColorsOf,
} from '@/features/catalog';
import { garmentPhotos } from '@/features/catalog/data/gallery';
import layout from '../product-layout.module.css';
import { HungRow } from '../hung-row/hung-row';
import { GarmentView } from './garment-view';

/** برای بالاتنه، همه‌ی شلوارها؛ برای شلوار، از هر مدل بالاتنه یکی */
function matches({ kind }: Garment) {
  if (!isTrouser(kind)) return garments.filter((item) => isTrouser(item.kind));
  const tops = garments.filter((item) => !isTrouser(item.kind));
  return tops.filter((item, index) => tops.findIndex((top) => top.model === item.model) === index);
}

export function GarmentPage({ colors }: { colors: readonly Garment[] }) {
  const first = colors[0]!;
  const department = departmentOf(first);
  return (
    <>
      <GarmentView
        colors={colors}
        photos={Object.fromEntries(colors.map((item) => [item.id, garmentPhotos(item)]))}
        otherColors={otherColorsOf(first.model)}
        crumbs={
          <Breadcrumb
            path={[
              { label: 'محصولات', href: '/products' },
              { label: department.name, href: departmentHref(department) },
              { label: first.name, href: `/product/${first.model}` },
            ]}
          />
        }
      />
      <section className={layout.band}>
        <h2>
          {isTrouser(first.kind)
            ? 'برای فروش مکمل، با این شلوار ست کنید'
            : 'برای فروش مکمل، با این شلوارها ست کنید'}
        </h2>
        <p>
          به‌جای نمایش جداگانه، این لباس‌ها را کنار هم بگذارید و یک ترکیب آماده به مشتری پیشنهاد
          بدهید.
        </p>
        <HungRow items={matches(first).map((item) => ({ item, href: garmentHref(item) }))} />
      </section>
    </>
  );
}
