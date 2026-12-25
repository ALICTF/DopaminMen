import { ButtonLink } from '@dopamine/ui';
import { Breadcrumb } from '@/components/page-head/page-head';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import {
  departmentHref,
  departmentOf,
  type NamedShirt,
  namedShirts,
  shirtFactsOf,
  shirtHref,
  Specs,
} from '@/features/catalog';
import { shirtPhotos } from '@/features/catalog/data/gallery';
import { salesMessage } from '@/lib/telegram';
import { Gallery } from '../gallery/gallery';
import layout from '../product-layout.module.css';
import { ShirtCard } from '../shirt-card/shirt-card';
import styles from './shirt-page.module.css';

/** چهار پیراهن بعدی فهرست؛ بعد از آخری، از اول */
function others(shirt: NamedShirt) {
  const at = namedShirts.indexOf(shirt);
  return [...namedShirts, ...namedShirts].slice(at + 1, at + 5);
}

export function ShirtPage({ shirt }: { shirt: NamedShirt }) {
  const department = departmentOf(shirt);
  const { colors, sizeCount, length, minimum } = shirtFactsOf(shirt.id);
  return (
    <>
      <section className={layout.product}>
        <div className={layout.crumbs}>
          <Breadcrumb
            path={[
              { label: 'محصولات', href: '/products' },
              { label: department.name, href: departmentHref(department) },
              { label: `پیراهن ${shirt.name}`, href: shirtHref(shirt) },
            ]}
          />
        </div>
        <Gallery
          cover
          className={styles.gallery}
          main={{
            src: `/images/lookbook/${shirt.id}`,
            label: `پیراهن ${shirt.name}، ${shirt.look}`,
          }}
          photos={shirtPhotos(shirt)}
        >
          <div className={styles.figure}>
            <Picture
              src={`/images/lookbook/${shirt.id}`}
              alt={`مردی با پیراهن ${shirt.name}، ${shirt.look}`}
              fill
              sizes="(max-width: 820px) 92vw, 560px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </Gallery>
        <div className={layout.info}>
          <h1 className={layout.title}>پیراهن {shirt.name}</h1>
          <p className={layout.lead}>
            {shirt.look}. برای دریافت قیمت همکاری و موجودی، کافی است اسم «{shirt.name}» را بفرستید.
          </p>
          {colors && (
            <p className={layout.color}>
              رنگ‌بندی: <b>{colors.join('، ')}</b>. موجودی هر رنگ با استعلام اعلام می‌شود.
            </p>
          )}
          <Specs
            className={layout.specs}
            items={[
              ['پارچه', shirt.fabric ?? 'با استعلام'],
              ['سایز', sizeCount ? `${shirt.sizes}، در ${sizeCount}` : shirt.sizes],
              ['قد لباس', length],
              minimum ? ['حداقل سفارش', minimum] : ['پک', 'با استعلام'],
              ['قیمت همکاری', 'با استعلام'],
            ]}
          />
          <div className={layout.actions}>
            <ButtonLink
              tone="blue"
              size="lg"
              href={salesMessage(`سلام، قیمت و موجودی پیراهن ${shirt.name} را می‌خواستم.`)}
              target="_blank"
              rel="noopener"
            >
              استعلام قیمت {shirt.name}
            </ButtonLink>
            <ButtonLink as={SiteLink} tone="outline" size="lg" href={departmentHref(department)}>
              همه‌ی پیراهن‌ها
            </ButtonLink>
          </div>
          <ul className={layout.notes}>
            <li>عرضه‌ی عمده و با پک، مستقیم از تولیدکننده.</li>
            <li>ارسال به سراسر کشور، معمولاً ۲ تا ۷ روزه.</li>
          </ul>
        </div>
      </section>
      <section className={layout.band}>
        <h2>پیراهن‌های دیگر</h2>
        <ul className={styles.others}>
          {others(shirt).map((item) => (
            <ShirtCard key={item.id} shirt={item} />
          ))}
        </ul>
      </section>
    </>
  );
}
