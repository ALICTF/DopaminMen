'use client';

import { Button } from '@dopamine/ui';
import { type CSSProperties, useRef, useState } from 'react';
import { Garment as HungGarment, hangLength, RailBar, RailPeg } from '@/components/garment';
import { SiteLink } from '@/components/site-link';
import {
  ColorChoice,
  type Garment,
  garmentHref,
  garmentTitle,
  CODE_LABEL,
  codeOf,
  isTrouser,
  secondPhoto,
  sizeLabel,
  type Tone,
} from '@/features/catalog';
import { hangOnRail, takeFromRail, useMyRail } from '@/features/my-rail';
import { CardTools } from '../card-tools/card-tools';
import styles from './model-card.module.css';

type Props = {
  colors: readonly Garment[];
  /** اگر فیلتر رنگ روشن است، کارت از همان رنگ شروع می‌کند */
  tone?: Tone;
  /** عکس کارت‌های نمای اول زودتر بار می‌شود */
  eager?: boolean;
};

/** یک مدل روی رگال، با همه‌ی رنگ‌هایش */
export function ModelCard({ colors, tone, eager }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [id, setId] = useState(() => (colors.find((item) => item.tone === tone) ?? colors[0]!).id);
  const garment = colors.find((item) => item.id === id)!;
  const hung = useMyRail().includes(id);

  return (
    <li className={styles.card}>
      <div ref={stage} className={styles.stage} data-trouser={isTrouser(garment.kind) || undefined}>
        <RailBar className={styles.bar} />
        <span className={styles.hung} style={{ '--hang': hangLength(id) } as CSSProperties}>
          <RailPeg className={styles.peg} />
          <HungGarment
            key={id}
            image={id}
            className={styles.garment}
            eager={eager}
            sizes="(max-width: 699px) 46vw, (max-width: 1100px) 30vw, 380px"
          />
        </span>
        <CardTools
          slug={garment.model}
          title={garmentTitle(garment)}
          photo={secondPhoto(garment)}
          current={id}
          onAdd={(added) => {
            // کارت همان رنگ را می‌گیرد تا لباس از جای خودش به رگال برود
            setId(added);
            hangOnRail([{ id: added, from: stage.current }]);
          }}
        />
      </div>
      <h3 className={styles.name}>
        <SiteLink href={garmentHref(garment)}>{garment.name}</SiteLink>
      </h3>
      <p className={styles.detail}>{[garment.color, garment.fabric].filter(Boolean).join('، ')}</p>
      <p className={styles.detail}>
        {sizeLabel(garment.sizes)}
        <span className={styles.code}>
          {CODE_LABEL} <bdi dir="ltr">{codeOf(garment.model)}</bdi>
        </span>
      </p>
      <p className={styles.price}>قیمت همکاری با استعلام</p>
      {colors.length > 1 && (
        <ColorChoice
          name={garment.name}
          className={styles.colors}
          options={colors}
          current={id}
          onSelect={setId}
        />
      )}
      <Button
        tone={hung ? 'outline' : 'ink'}
        className={styles.add}
        aria-label={`${hung ? 'برداشتن' : 'افزودن'} ${garmentTitle(garment)} ${hung ? 'از' : 'به'} رگال من`}
        onClick={() => (hung ? takeFromRail(id) : hangOnRail([{ id, from: stage.current }]))}
      >
        {hung ? 'برداشتن از رگال من' : 'افزودن به رگال من'}
      </Button>
    </li>
  );
}
