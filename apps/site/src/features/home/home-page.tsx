// محصولات index ندارد؛ وگرنه کد و استایل همه‌ی صفحه‌هایش به صفحه‌ی اول هم می‌آمد
import { ProductShelf } from '@/features/products/shelf/product-shelf';
import { Faq, TermsStrip } from '@/features/wholesale';
import { BrandHero } from './sections/brand-hero/brand-hero';
import { NamedShirts } from './sections/named-shirts/named-shirts';
import { RailShowcase } from './sections/rail-showcase/rail-showcase';
import { SetBuilder } from './sections/set-builder/set-builder';
import { Statement } from './sections/statement/statement';

/** رگال، دسته‌بندی تصویری فهرست زیر خودش هم هست؛ هر دو دسته را از نشانی می‌خوانند. */
export function HomePage() {
  return (
    <>
      <BrandHero />
      <TermsStrip />
      <RailShowcase />
      <ProductShelf />
      <SetBuilder />
      <NamedShirts />
      <Statement />
      <Faq />
    </>
  );
}
