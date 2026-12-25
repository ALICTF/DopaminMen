'use client';

import { Button, ButtonLink } from '@dopamine/ui';
import { useState } from 'react';
import { SiteLink } from '@/components/site-link';
import { categories, shelves } from '@/features/catalog';
import { useQuery } from '@/lib/hooks/use-address';
import { CardGrid, ProductCard } from '../card-grid/card-grid';
import { findProduct } from '../find-product';
import styles from './product-shelf.module.css';

const LIMIT = 8;

/** پیراهن‌های اسم‌دار هم در دسته‌ی پیراهن‌اند */
function inCategory(slug: string, chosen: (typeof categories)[number]) {
  const product = findProduct(slug);
  if (!product) return false;
  const kind = 'shirt' in product ? 'overshirt' : product.colors[0]!.kind;
  return chosen.kinds.includes(kind);
}

/** فهرست صفحه‌ی اول. دسته را رگال بالای آن انتخاب می‌کند و هر دو از نشانی می‌خوانند. */
export function ProductShelf() {
  const [query, setQuery] = useQuery('category');
  const [tab, setTab] = useState(shelves[0]!.id);
  const category = categories.find(({ slug }) => slug === query);

  // تبی که در این دسته محصولی ندارد، دیده نمی‌شود
  const tabs = shelves
    .map((shelf) => ({
      ...shelf,
      slugs: shelf.slugs.filter((slug) => !category || inCategory(slug, category)),
    }))
    .filter(({ slugs }) => slugs.length > 0);
  const current = tabs.find(({ id }) => id === tab) ?? tabs[0]!;

  return (
    <section className={styles.section} id="products" aria-label="فهرست محصولات">
      <div className={styles.head}>
        <h2 className={styles.title}>محصولات {category?.name ?? 'دوپامین'}</h2>
        <div className={styles.tabs} role="group" aria-label="ترتیب محصولات">
          {tabs.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === current.id}
              onClick={() => setTab(id)}
            >
              {name}
            </button>
          ))}
        </div>
        {category && (
          <Button tone="outline" className={styles.clear} onClick={() => setQuery('')}>
            نمایش همه‌ی دسته‌ها
          </Button>
        )}
      </div>
      <CardGrid>
        {current.slugs.slice(0, LIMIT).map((slug) => (
          <ProductCard key={slug} slug={slug} />
        ))}
      </CardGrid>
      <p className={styles.more}>
        <ButtonLink as={SiteLink} tone="outline" size="lg" href="/products">
          همه‌ی محصولات
        </ButtonLink>
      </p>
    </section>
  );
}
