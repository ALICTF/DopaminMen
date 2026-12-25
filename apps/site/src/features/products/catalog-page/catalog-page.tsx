import { type Crumb, PageHead } from '@/components/page-head/page-head';
import { SiteLink } from '@/components/site-link';
import {
  type Department,
  departmentHref,
  departments,
  garments,
  namedShirts,
} from '@/features/catalog';
import { OrderSteps } from '@/features/wholesale';
import styles from './catalog-page.module.css';
import { TrouserGuide } from '../trouser-guide/trouser-guide';
import { ProductList } from './product-list';

const ALL: Crumb = { label: 'محصولات', href: '/products' };

/** همه‌ی لباس‌ها، یا فقط یک دسته */
export function CatalogPage({ department }: { department?: Department }) {
  const href = department ? departmentHref(department) : ALL.href;
  const tabs = [
    { name: 'همه', href: ALL.href },
    ...departments.map((item) => ({ name: item.name, href: departmentHref(item) })),
  ];
  return (
    <>
      <PageHead
        className={styles.head}
        path={department ? [ALL, { label: department.name, href }] : [ALL]}
        title={department?.title ?? 'کالکشن پوشاک مردانه‌ی دوپامین'}
        lead={
          department?.lead ??
          'رنگ‌بندی هر مدل را همین‌جا ببینید. مدل‌های مناسب فروشگاهتان را به رگال من اضافه کنید و قیمت همکاری همه را یک‌جا بگیرید.'
        }
      >
        <nav className={styles.tabs} aria-label="دسته‌های لباس">
          {tabs.map((tab) => (
            <SiteLink
              key={tab.href}
              href={tab.href}
              aria-current={tab.href === href ? 'page' : undefined}
            >
              {tab.name}
            </SiteLink>
          ))}
        </nav>
      </PageHead>
      <ProductList
        garments={department?.garments ?? garments}
        shirts={department?.shirts ?? namedShirts}
      />
      {department?.slug === 'trousers' && <TrouserGuide />}
      <OrderSteps />
    </>
  );
}
