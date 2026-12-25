'use client';

import { ArrowButton, Button } from '@dopamine/ui';
import { useRef, useState } from 'react';
import {
  FlatGarment,
  Garment,
  type GarmentImage,
  hangLength,
  RailBar,
  RailPeg,
} from '@/components/garment';
import { garmentTitle, getGarment } from '@/features/catalog';
import { hangOnRail } from '@/features/my-rail';
import styles from './set-builder.module.css';
import { SnapRow, type SnapRowHandle } from './snap-row';

const TOPS: readonly GarmentImage[] = [
  'half-zip-burgundy',
  'hoodie-navy',
  'lamer-shirt-brown',
  'polo-sky',
  'polo-charcoal',
  'polo-ivory',
  'polo-matcha',
  'lamer-jacket-ivory',
  'hybrid-hoodie-navy',
];
const TROUSERS: readonly GarmentImage[] = [
  'torino-trouser-cream',
  'footer-trouser-grey',
  'corduroy-navy',
];

// کمر شلوار زیر کوتاه‌ترین بالاتنه برود تا فاصله‌ای بینشان دیده نشود
const lengths = TOPS.map(hangLength);
const OVERLAP = ((Math.max(...lengths) - Math.min(...lengths) + 0.075) * 0.96).toFixed(4);

const middle = (list: readonly unknown[]) => list.length >> 1;

export function SetBuilder() {
  const tops = useRef<SnapRowHandle>(null);
  const trousers = useRef<SnapRowHandle>(null);
  const [top, setTop] = useState(middle(TOPS));
  const [trouser, setTrouser] = useState(middle(TROUSERS));
  const topId = TOPS[top]!;
  const trouserId = TROUSERS[trouser]!;

  const titles = [topId, trouserId].map((id) => garmentTitle(getGarment(id)));

  const hangBoth = () =>
    hangOnRail([
      { id: topId, from: tops.current?.item(top) },
      { id: trouserId, from: trousers.current?.item(trouser) },
    ]);

  return (
    <section className={styles.section} id="sets">
      <div className={styles.text}>
        <h2 className={styles.title}>
          فقط محصول نفروشید؛ <span>ست پیشنهاد دهید.</span>
        </h2>
        <p className={styles.lead}>
          مشتری‌ای که برای شلوار آمده، با دیدن یک دورس هماهنگ ممکن است ست کامل را بخرد. اینجا چند
          ترکیب آماده بسازید و هر کدام را پسندیدید، به رگالتان اضافه کنید.
        </p>
        <div className={styles.controls}>
          <div>
            <p aria-live="polite">{titles[0]}</p>
            <ArrowButton
              direction="previous"
              label="بالاتنه‌ی قبلی"
              onClick={() => tops.current?.step(-1)}
            />
            <ArrowButton
              direction="next"
              label="بالاتنه‌ی بعدی"
              onClick={() => tops.current?.step(1)}
            />
          </div>
          <div>
            <p aria-live="polite">{titles[1]}</p>
            <ArrowButton
              direction="previous"
              label="شلوار قبلی"
              onClick={() => trousers.current?.step(-1)}
            />
            <ArrowButton
              direction="next"
              label="شلوار بعدی"
              onClick={() => trousers.current?.step(1)}
            />
          </div>
        </div>
        <Button
          size="lg"
          className={styles.add}
          aria-label={`افزودن به رگال من: ${titles.join(' و ')}`}
          onClick={hangBoth}
        >
          افزودن به رگال من
        </Button>
      </div>

      <div className={styles.stage}>
        <RailBar className={styles.bar} />
        <SnapRow
          ref={tops}
          label="بالاتنه‌ها"
          className={styles.tops}
          active={top}
          onActiveChange={setTop}
        >
          {TOPS.map((id) => (
            <span key={id} className={styles.top}>
              <RailPeg className={styles.peg} />
              <Garment image={id} sizes="(max-width: 820px) 64vw, 450px" />
            </span>
          ))}
        </SnapRow>
        <SnapRow
          ref={trousers}
          label="شلوارها"
          className={styles.trousers}
          style={{ marginTop: `calc(var(--slide) * -${OVERLAP} - 34px)` }}
          active={trouser}
          onActiveChange={setTrouser}
        >
          {TROUSERS.map((id) => (
            <FlatGarment
              key={id}
              image={id}
              className={styles.trouser}
              sizes="(max-width: 820px) 35vw, 245px"
            />
          ))}
        </SnapRow>
      </div>
    </section>
  );
}
