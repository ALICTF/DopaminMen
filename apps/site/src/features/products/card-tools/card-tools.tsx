'use client';

import { cx } from '@dopamine/ui';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Picture } from '@/components/picture';
import type { Garment } from '@/features/catalog';
import { addFavorite, removeFavorite, useFavorites } from '@/features/favorites';
import styles from './card-tools.module.css';

// تا کسی نمای سریع را باز نکند، کدش بار نمی‌شود
const load = () => import('../quick-view/quick-view');
const QuickView = lazy(() => load().then((module) => ({ default: module.QuickView })));

type Props = {
  slug: string;
  /** نام کامل محصول، برای نام دکمه‌ها */
  title: string;
  /** عکس دوم؛ با ماوس روی کارت، یا با دکمه‌اش در گوشی دیده می‌شود */
  photo: string;
  current?: Garment['id'];
  /** رنگی که در نمای سریع به رگال اضافه شد */
  onAdd?: (id: Garment['id']) => void;
};

/** لایه‌ی روی عکس کارت: عکس دوم، علاقه‌مندی و نمای سریع */
export function CardTools({ slug, title, photo, current, onAdd }: Props) {
  const [peek, setPeek] = useState(false);
  // عکس دوم فقط وقتی دانلود می‌شود که کسی بخواهد ببیندش
  const [wanted, setWanted] = useState(false);
  const tools = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const liked = useFavorites().includes(slug);

  // این لایه کلیک نمی‌گیرد؛ رسیدن ماوس از خود کارت خوانده می‌شود
  useEffect(() => {
    const card = tools.current?.closest('li');
    if (!card) return;
    const peekNow = () => {
      setWanted(true);
      setPeek(true);
    };
    const enter = (event: PointerEvent) => event.pointerType === 'mouse' && peekNow();
    const leave = (event: PointerEvent) => event.pointerType === 'mouse' && setPeek(false);
    // ماوس شاید پیش از آماده شدن صفحه روی کارت رسیده باشد
    const early = requestAnimationFrame(() => {
      if (card.matches(':hover') && matchMedia('(hover: hover)').matches) peekNow();
    });
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(early);
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
    };
  }, []);

  const swap = (next: boolean) => {
    if (next) setWanted(true);
    setPeek(next);
  };

  return (
    <div ref={tools} className={styles.tools}>
      {wanted && (
        <Picture
          key={photo}
          className={cx(styles.photo, peek && styles.shown)}
          src={photo}
          alt={peek ? `عکس دیگری از ${title}` : ''}
          fill
          sizes="(max-width: 699px) 46vw, (max-width: 1100px) 30vw, 380px"
          loading="eager"
          // تا عکس نرسیده، لباس اصلی دیده می‌شود
          onLoad={(event) => (event.currentTarget.dataset.ready = '')}
          ref={(image) => {
            if (image?.complete && image.naturalWidth) image.dataset.ready = '';
          }}
        />
      )}
      <button
        type="button"
        className={cx(styles.tool, styles.like)}
        aria-pressed={liked}
        aria-label={`علاقه‌مندی: ${title}`}
        onClick={() => (liked ? removeFavorite(slug) : addFavorite(slug))}
      >
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z" />
        </svg>
      </button>
      <button
        type="button"
        className={cx(styles.tool, styles.swap)}
        aria-pressed={peek}
        aria-label={`عکس دوم ${title}`}
        onClick={() => swap(!peek)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M8 4h12v12H8zM4 8v12h12" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        className={cx(styles.tool, styles.quick)}
        aria-label={`نمای سریع ${title}`}
        onPointerEnter={() => void load()}
        onClick={() => setOpen(true)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span>نمای سریع</span>
      </button>
      {open && (
        <Suspense>
          <QuickView slug={slug} current={current} onAdd={onAdd} onClosed={() => setOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
