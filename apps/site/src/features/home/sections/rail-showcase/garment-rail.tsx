'use client';

import { cx } from '@dopamine/ui';
import {
  type CSSProperties,
  type MouseEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Garment, hangLength, RailBar, RailPeg } from '@/components/garment';
import { categories, garments, garmentTitle, isTrouser } from '@/features/catalog';
import { hangOnRail, takeFromRail, useMyRail } from '@/features/my-rail';
import { useDragScroll } from '@/lib/hooks/use-drag-scroll';
import { useQuery } from '@/lib/hooks/use-address';
import { prefersReducedMotion } from '@/lib/motion';
import { scrollToCenter } from '@/lib/scroll-to-center';
import { CategoryList } from './category-list';
import { GarmentCard } from './garment-card';
import styles from './rail-showcase.module.css';
import { useRailSwing } from './use-rail-swing';

/** دسته‌ی کم‌تعداد بازتر چیده می‌شود تا میله خالی به نظر نرسد */
const FEW = 4;

function garmentsOf(slug: string | null) {
  const kinds = categories.find((category) => category.slug === slug)?.kinds;
  return kinds ? garments.filter(({ kind }) => kinds.includes(kind)) : garments;
}

export function GarmentRail() {
  const rail = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);
  // دسته در نشانی است تا فهرست محصولات زیر رگال هم همان را نشان دهد
  const [query, setCategory] = useQuery('category');
  const category = categories.find(({ slug }) => slug === query)?.slug ?? null;
  const [choice, setPicked] = useState(0);
  const myRail = useMyRail();
  const shown = garmentsOf(category);
  // دسته ممکن است از بیرون عوض شود و رگال کوتاه‌تر شود
  const picked = choice < shown.length ? choice : 0;
  const garment = shown[picked]!;

  const wasDragged = useDragScroll(rail);
  useRailSwing(rail, category, picked);

  // رگال هر دسته از سر خودش شروع می‌شود
  useLayoutEffect(() => {
    if (rail.current) rail.current.scrollLeft = 0;
  }, [category]);

  useEffect(() => {
    const item = rail.current?.children[picked];
    if (rail.current && item) scrollToCenter(rail.current, item);
  }, [picked]);

  const showCategory = (slug: string | null) => {
    if (slug === category) return;
    setCategory(slug ?? '');
    setPicked(0);
  };

  const pick = (event: MouseEvent, index: number) => {
    // event.detail صفر یعنی انتخاب با صفحه‌کلید
    if (event.detail !== 0 && wasDragged()) return;
    setPicked(index);
    // در گوشی، کارت ممکن است زیر رگال ثابت پایین باشد
    card.current?.scrollIntoView({
      block: 'nearest',
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
  };

  const step = (by: number) => setPicked((picked + by + shown.length) % shown.length);

  const hung = myRail.includes(garment.id);
  const toggle = () => {
    if (hung) takeFromRail(garment.id);
    else hangOnRail([{ id: garment.id, from: rail.current?.children[picked] }]);
  };

  return (
    <>
      <div className={styles.railBox}>
        <RailBar className={styles.bar} />
        <CategoryList current={category} onSelect={showCategory} />
        <ul
          ref={rail}
          className={cx(styles.rail, shown.length <= FEW && styles.roomy)}
          aria-label="رگال لباس‌ها"
        >
          {shown.map((item, index) => {
            const trouser = isTrouser(item.kind);
            return (
              <li
                key={item.id}
                className={cx(
                  styles.item,
                  trouser && styles.trouser,
                  index === picked && styles.picked,
                  index > picked && styles.aside,
                )}
                style={{ '--hang': hangLength(item.id).toFixed(3) } as CSSProperties}
              >
                <RailPeg className={styles.peg} />
                <button
                  type="button"
                  className={styles.hung}
                  aria-label={garmentTitle(item)}
                  aria-pressed={index === picked}
                  onClick={(event) => pick(event, index)}
                >
                  <Garment
                    image={item.id}
                    className={styles.garment}
                    sizes={
                      trouser
                        ? '(max-width: 820px) 138px, 219px'
                        : '(max-width: 820px) 270px, (max-width: 1900px) 23vw, 430px'
                    }
                  />
                  <span className={styles.hit} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <GarmentCard
        ref={card}
        garment={garment}
        position={picked + 1}
        total={shown.length}
        hung={hung}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
        onToggle={toggle}
        onColor={(id) => setPicked(shown.findIndex((item) => item.id === id))}
      />
    </>
  );
}
