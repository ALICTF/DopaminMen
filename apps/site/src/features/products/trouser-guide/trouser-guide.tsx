'use client';

import { useState } from 'react';
import { Garment, type GarmentImage, RailBar, RailPeg } from '@/components/garment';
import { SiteLink } from '@/components/site-link';
import { Swing } from '@/components/swing/swing';
import { ColorChoice, garmentHref, getGarment } from '@/features/catalog';
import styles from './trouser-guide.module.css';

const TROUSERS = (['corduroy-navy', 'footer-trouser-grey', 'corduroy-black'] as const).map(
  getGarment,
);

export function TrouserGuide() {
  const [current, setCurrent] = useState<GarmentImage>('corduroy-navy');

  const garment = getGarment(current);

  return (
    <section className={styles.section} id="guide">
      <h2 className={styles.title}>سه نکته در خرید عمده‌ی شلوار مردانه</h2>
      <div className={styles.figure}>
        <div className={styles.fit}>
          <h3>تن‌خور و قواره</h3>
          <p>مشتری در اتاق پرو تصمیم می‌گیرد. برش اصولی یعنی کمر درست بنشیند و پاچه صاف بایستد.</p>
        </div>
        <div className={styles.fabric}>
          <h3>کیفیت پارچه</h3>
          <p>
            جنس، ایستایی و دوام پارچه را ببینید. شلواری که زود زانو نیندازد، مشتری را راضی نگه
            می‌دارد.
          </p>
        </div>
        <div className={styles.color}>
          <h3>رنگ‌بندی کاربردی</h3>
          <p>
            سورمه‌ای، طوسی و مشکی رنگ‌های قابل‌ست‌اند. با همین سه رنگ، کنار هر دورس یا هودی یک شلوار
            هم برای پیشنهاد دارید.
          </p>
        </div>
        <div className={styles.trouser}>
          <RailBar className={styles.bar} />
          <RailPeg className={styles.peg} />
          <Swing key={current} className={styles.hung}>
            <Garment image={current} sizes="(max-width: 820px) 42vw, 328px" />
          </Swing>
          <div className={styles.choice}>
            <ColorChoice name="شلوار" options={TROUSERS} current={current} onSelect={setCurrent} />
            <SiteLink href={garmentHref(garment)}>{garment.name}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
