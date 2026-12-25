'use client';

import { toPersianDigits } from '@dopamine/shared';
import { Button, ButtonLink } from '@dopamine/ui';
import { type CSSProperties, type ReactNode, useRef } from 'react';
import { Garment as HungGarment, hangLength, RailBar, RailPeg } from '@/components/garment';
import { Swing } from '@/components/swing/swing';
import {
  ColorChoice,
  type Garment,
  garmentTitle,
  isTrouser,
  type Photo,
  Specs,
} from '@/features/catalog';
import { hangOnRail, inquiryLink, takeFromRail, useMyRail } from '@/features/my-rail';
import { useHash } from '@/lib/hooks/use-address';
import { Gallery } from '../gallery/gallery';
import layout from '../product-layout.module.css';
import { HungRow } from '../hung-row/hung-row';
import styles from './garment-view.module.css';

const ASK = 'با استعلام';

type Props = {
  colors: readonly Garment[];
  /** رنگ‌های بدون عکس */
  otherColors: readonly string[];
  /** عکس‌های دیگر هر رنگ، با id لباس */
  photos: Readonly<Record<string, readonly Photo[]>>;
  crumbs: ReactNode;
};

/** نمایش یک مدل. رنگ انتخاب‌شده در نشانی می‌ماند تا بشود همان رنگ را برای کسی فرستاد. */
export function GarmentView({ colors, otherColors, photos, crumbs }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLElement>(null);
  const [hash, setHash] = useHash();
  const garment = colors.find(({ id }) => id === hash) ?? colors[0]!;
  const row = useRef<HTMLDivElement>(null);
  const hung = useMyRail().includes(garment.id);

  const hangAll = () => {
    const hangers = row.current?.querySelectorAll('li');
    hangOnRail(colors.map(({ id }, index) => ({ id, from: hangers?.[index] })));
  };

  return (
    <>
      <section ref={top} className={layout.product}>
        <div className={layout.crumbs}>{crumbs}</div>
        <Gallery
          key={garment.id}
          main={{
            src: `/images/garments/${garment.id}`,
            label: `${garmentTitle(garment)}، روی رگال`,
          }}
          photos={photos[garment.id] ?? []}
        >
          <div
            ref={stage}
            className={styles.stage}
            data-trouser={isTrouser(garment.kind) || undefined}
            role="img"
            aria-label={garmentTitle(garment)}
          >
            <RailBar className={styles.bar} />
            <div
              className={styles.hung}
              style={{ '--hang': hangLength(garment.id) } as CSSProperties}
            >
              <RailPeg className={styles.peg} />
              <Swing key={garment.id} className={styles.garment}>
                <HungGarment image={garment.id} sizes="(max-width: 820px) 80vw, 640px" eager />
              </Swing>
            </div>
          </div>
        </Gallery>
        <div className={layout.info}>
          <h1 className={layout.title}>{garment.name}</h1>
          <p className={layout.lead}>{garment.detail}</p>
          <p className={layout.color} aria-live="polite">
            رنگ: <b>{garment.color}</b>
          </p>
          {colors.length > 1 && (
            <ColorChoice
              name={garment.name}
              options={colors}
              current={garment.id}
              onSelect={setHash}
            />
          )}
          {otherColors.length > 0 && (
            <p className={layout.color}>
              رنگ‌های دیگر این مدل: <b>{otherColors.join('، ')}</b>
            </p>
          )}
          <Specs
            className={layout.specs}
            items={[
              ['پارچه', garment.fabric ?? ASK],
              ['سایز', garment.sizes ?? ASK],
              ['پک', garment.pack ?? ASK],
              ['قیمت همکاری', ASK],
            ]}
          />
          <div className={layout.actions}>
            <Button
              tone={hung ? 'outline' : 'ink'}
              size="lg"
              onClick={() =>
                hung
                  ? takeFromRail(garment.id)
                  : hangOnRail([{ id: garment.id, from: stage.current }])
              }
            >
              {hung ? 'برداشتن از رگال من' : 'افزودن به رگال من'}
            </Button>
            <ButtonLink
              tone="outline"
              size="lg"
              href={inquiryLink([garment])}
              target="_blank"
              rel="noopener"
            >
              استعلام قیمت همین رنگ
            </ButtonLink>
          </div>
          <ul className={layout.notes}>
            <li>عرضه‌ی عمده و با پک، مستقیم از تولیدکننده.</li>
            <li>ارسال به سراسر کشور، معمولاً ۲ تا ۷ روزه.</li>
          </ul>
        </div>
      </section>
      {colors.length > 1 && (
        <section className={layout.band}>
          <h2>
            {garment.name} در {toPersianDigits(colors.length)} رنگ
          </h2>
          <p>
            رنگ‌های هر مدل معمولاً با هم سفارش داده می‌شوند. مشتریان شما کدام رنگ را بیشتر می‌پسندند؟
          </p>
          <div ref={row}>
            <HungRow
              current={garment.id}
              items={colors.map((item) => ({ item, label: item.color }))}
              onPick={(id) => {
                setHash(id);
                top.current?.scrollIntoView();
              }}
            />
          </div>
          <p className={styles.all}>
            <Button size="lg" onClick={hangAll}>
              افزودن هر {toPersianDigits(colors.length)} رنگ به رگال من
            </Button>
          </p>
        </section>
      )}
    </>
  );
}
