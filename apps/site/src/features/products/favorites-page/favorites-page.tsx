'use client';

import { ButtonLink } from '@dopamine/ui';
import { PageHead } from '@/components/page-head/page-head';
import { SiteLink } from '@/components/site-link';
import { useFavorites } from '@/features/favorites';
import { CardGrid, ProductCard } from '../card-grid/card-grid';
import styles from './favorites-page.module.css';

/** محصولات نشان‌شده؛ فهرست فقط در همین مرورگر است */
export function FavoritesPage() {
  const slugs = useFavorites();
  return (
    <>
      <PageHead
        path={[{ label: 'علاقه‌مندی‌ها', href: '/favorites' }]}
        title="علاقه‌مندی‌های شما"
        lead="محصولاتی که با نشان قلب علامت زده‌اید. این فهرست فقط در همین دستگاه می‌ماند."
      />
      <section className={styles.section} aria-label="محصولات نشان‌شده">
        {slugs.length > 0 ? (
          <CardGrid>
            {slugs.map((slug) => (
              <ProductCard key={slug} slug={slug} />
            ))}
          </CardGrid>
        ) : (
          <div className={styles.empty}>
            <p>هنوز محصولی را علامت نزده‌اید.</p>
            <ButtonLink as={SiteLink} size="lg" href="/products">
              مشاهده‌ی محصولات
            </ButtonLink>
          </div>
        )}
      </section>
    </>
  );
}
