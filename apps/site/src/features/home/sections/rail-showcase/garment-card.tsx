import { toPersianDigits } from '@dopamine/shared';
import { ArrowButton, Button } from '@dopamine/ui';
import type { Ref } from 'react';
import { SiteLink } from '@/components/site-link';
import {
  ColorChoice,
  colorsOf,
  type Garment,
  garmentHref,
  garmentTitle,
  Specs,
} from '@/features/catalog';
import styles from './garment-card.module.css';

type Props = {
  ref: Ref<HTMLDivElement>;
  garment: Garment;
  /** جای لباس روی رگال، از یک */
  position: number;
  total: number;
  hung: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToggle: () => void;
  onColor: (id: Garment['id']) => void;
};

/** مشخصه‌ای که هنوز اعلام نشده جا خالی نمی‌ماند */
const ASK = 'با استعلام';

export function GarmentCard({
  ref,
  garment,
  position,
  total,
  hung,
  onPrevious,
  onNext,
  onToggle,
  onColor,
}: Props) {
  const colors = colorsOf(garment.model);
  const action = hung ? 'برداشتن از رگال من' : 'افزودن به رگال من';
  return (
    <div ref={ref} className={styles.card}>
      <div>
        <h3 className={styles.name} aria-live="polite">
          {garment.name}
        </h3>
        <p className={styles.detail}>{garment.detail}</p>
        <SiteLink className={styles.more} href={garmentHref(garment)}>
          دیدن صفحه‌ی این لباس
        </SiteLink>
      </div>
      <div className={styles.facts}>
        <Specs
          live
          className={styles.specs}
          items={[
            ['رنگ', garment.color],
            ['پارچه', garment.fabric ?? ASK],
            ['سایز', garment.sizes ?? ASK],
            ['پک', garment.pack ?? ASK],
          ]}
        />
        {colors.length > 1 && (
          <ColorChoice
            name={`${garment.name} روی رگال`}
            options={colors}
            current={garment.id}
            onSelect={onColor}
          />
        )}
      </div>
      <div className={styles.actions}>
        <Button
          className={styles.toggle}
          aria-label={`${action}: ${garmentTitle(garment)}`}
          onClick={onToggle}
        >
          {action}
        </Button>
        <div className={styles.stepper}>
          <ArrowButton direction="previous" label="لباس قبلی" onClick={onPrevious} />
          <span>
            {toPersianDigits(position)} از {toPersianDigits(total)}
          </span>
          <ArrowButton direction="next" label="لباس بعدی" onClick={onNext} />
        </div>
      </div>
    </div>
  );
}
