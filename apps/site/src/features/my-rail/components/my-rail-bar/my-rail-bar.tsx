'use client';

import { toPersianDigits } from '@dopamine/shared';
import { ButtonLink, cx } from '@dopamine/ui';
import { useEffect, useRef } from 'react';
import { Garment, RailPeg } from '@/components/garment';
import { garmentTitle, getGarment, isTrouser } from '@/features/catalog';
import { takeFromRail } from '../../hang-on-rail';
import { inquiryLink } from '../../inquiry-link';
import { useMyRail } from '../../store';
import styles from './my-rail-bar.module.css';

/** جای لباس روی رگال؛ هر جای پرنشده یک چوب‌لباسی خالی دارد */
const HANGERS = 8;

/** رگال ایستاده‌ی پایین صفحه؛ لباس‌ها با چوب‌لباسی خودشان رویش می‌نشینند. */
export function MyRailBar() {
  const items = useMyRail().map(getGarment);
  const list = useRef<HTMLUListElement>(null);
  const before = useRef(0);
  const count = items.length;

  // لباس تازه همیشه در دید باشد؛ با برداشتن لباس، رگال سر جایش می‌ماند
  useEffect(() => {
    const newest = list.current?.children[count - 1];
    if (list.current && newest instanceof HTMLElement && count > before.current) {
      // راست‌به‌چپ: لباسی که از لبه‌ی چپ بیرون است، offsetLeft منفی دارد
      list.current.scrollLeft = Math.min(0, newest.offsetLeft - 24);
    }
    before.current = count;
  }, [count]);

  return (
    <aside
      className={cx(styles.bar, count === 0 && styles.empty)}
      aria-label="رگال من"
      data-my-rail
      tabIndex={-1}
    >
      <p className={styles.title} role="status">
        رگال من
        {count > 0 && (
          <>
            <span className={styles.comma}>، </span>
            <span className={styles.count}>{toPersianDigits(count)} لباس</span>
          </>
        )}
      </p>
      <ul ref={list} className={styles.items}>
        {items.map((garment) => (
          <li key={garment.id} className={cx(isTrouser(garment.kind) && styles.trouser)}>
            <RailPeg className={styles.peg} />
            <button
              type="button"
              data-rail-item={garment.id}
              aria-label={`برداشتن ${garmentTitle(garment)}`}
              title={garmentTitle(garment)}
              onClick={() => takeFromRail(garment.id)}
            >
              <Garment image={garment.id} sizes="96px" eager />
              <svg className={styles.remove} viewBox="0 0 20 20" aria-hidden="true">
                <path d="m6 6 8 8m0-8-8 8" />
              </svg>
            </button>
          </li>
        ))}
        {Array.from({ length: Math.max(0, HANGERS - count) }, (_, index) => (
          <li key={index} className={styles.spare} aria-hidden="true">
            <RailPeg className={styles.sparePeg} />
          </li>
        ))}
      </ul>
      {count === 0 ? (
        <p className={styles.hint}>لباسی انتخاب کنید</p>
      ) : (
        <ButtonLink
          tone="blue"
          className={styles.send}
          href={inquiryLink(items)}
          target="_blank"
          rel="noopener"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.5 3.5 2.6 10.8c-.9.4-.9 1.6 0 1.9l4.7 1.6 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.7 3.5c.7.5 1.6.1 1.8-.7L23 4.8c.2-.9-.6-1.6-1.5-1.3ZM9.7 14.6l8.6-7.4-6.9 8.5-.3 2.6Z" />
          </svg>
          استعلام قیمت
        </ButtonLink>
      )}
    </aside>
  );
}
