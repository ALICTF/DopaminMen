'use client';

import { cx } from '@dopamine/ui';
import { type ReactNode, useState } from 'react';
import { Picture } from '@/components/picture';
import type { Photo } from '@/features/catalog';
import styles from './gallery.module.css';

type Props = {
  /** نمای اصلی، مثل لباس آویزان روی رگال */
  children: ReactNode;
  main: { src: string; label: string };
  photos: readonly Photo[];
  /** عکس‌های مدل، همه‌ی قاب را پر می‌کنند */
  cover?: boolean;
  className?: string;
};

/**
 * نمای اصلی محصول با عکس‌های دیگرش زیر آن. نمای اصلی همیشه در صفحه می‌ماند،
 * چون پرواز لباس به رگال من از جای همان شروع می‌شود.
 */
export function Gallery({ children, main, photos, cover, className }: Props) {
  const [shown, setShown] = useState<Photo>();
  return (
    <div className={cx(styles.gallery, className)}>
      <div className={styles.view}>
        <div className={cx(shown && styles.hidden)}>{children}</div>
        {shown && (
          <div key={shown.src} className={cx(styles.photo, cover && styles.cover)}>
            <Picture
              src={shown.src}
              alt={shown.alt}
              width={shown.width}
              height={shown.height}
              sizes="(max-width: 820px) 92vw, 640px"
              loading="eager"
              // عکس کوچک بیش از حد بزرگ نمی‌شود تا تار نشود
              style={
                cover
                  ? undefined
                  : {
                      width: `min(100cqw, ${((shown.width / shown.height) * 100).toFixed(1)}cqh, ${Math.round(shown.width * 1.8)}px)`,
                    }
              }
            />
          </div>
        )}
      </div>
      <ul className={styles.thumbs} aria-label="عکس‌های این محصول">
        <li>
          <button
            type="button"
            aria-pressed={!shown}
            aria-label={main.label}
            onClick={() => setShown(undefined)}
          >
            <Picture src={main.src} alt="" fill sizes="76px" />
          </button>
        </li>
        {photos.map((photo) => (
          <li key={photo.src}>
            <button
              type="button"
              aria-label={photo.alt}
              aria-pressed={shown?.src === photo.src}
              onClick={() => setShown(photo)}
            >
              <Picture src={photo.src} alt={photo.alt} fill sizes="76px" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
