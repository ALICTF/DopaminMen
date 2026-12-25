'use client';

import { toPersianDigits } from '@dopamine/shared';
import { lazy, Suspense, useState } from 'react';
import { SiteLink } from '@/components/site-link';
import { useFavorites } from '@/features/favorites';
import { showMyRail, useMyRail } from '@/features/my-rail';
import styles from './shop-tools.module.css';

const load = () => import('@/features/products/search/search-dialog');
const SearchDialog = lazy(() => load().then((module) => ({ default: module.SearchDialog })));

const Count = ({ value }: { value: number }) =>
  value > 0 && (
    // با هر تغییر دوباره ساخته می‌شود تا حرکت کوتاهش از نو اجرا شود
    <span key={value} className={styles.count} aria-hidden="true">
      {toPersianDigits(value)}
    </span>
  );

const amount = (value: number) => (value ? `، ${toPersianDigits(value)} مورد` : '، خالی');

/** ابزارهای خرید سربرگ: جست‌وجو، علاقه‌مندی و رگال من */
export function ShopTools() {
  const [searching, setSearching] = useState(false);
  const liked = useFavorites().length;
  const hung = useMyRail().length;

  return (
    <div className={styles.tools}>
      <button
        type="button"
        aria-label="جست‌وجوی محصول"
        onPointerEnter={() => void load()}
        onClick={() => setSearching(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
      <SiteLink
        className={styles.liked}
        href="/favorites"
        aria-label={`علاقه‌مندی‌ها${amount(liked)}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z" />
        </svg>
        <Count value={liked} />
      </SiteLink>
      <button type="button" aria-label={`رفتن به رگال من${amount(hung)}`} onClick={showMyRail}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 7.5a2.2 2.2 0 1 1 3 2c-.8.3-1 .8-1 1.7L3.4 16.4c-1 .7-.6 2.1.6 2.1h16c1.2 0 1.6-1.4.6-2.1L12 11.2" />
        </svg>
        <Count value={hung} />
      </button>
      {searching && (
        <Suspense>
          <SearchDialog onClosed={() => setSearching(false)} />
        </Suspense>
      )}
    </div>
  );
}
