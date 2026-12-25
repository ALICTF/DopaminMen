import type { ReactNode } from 'react';
import { Garment, RailBar, RailPeg } from '@/components/garment';
import styles from './brand-hero.module.css';

type Slide = {
  id: string;
  /** نام اسلاید در نوار پایین */
  tab: string;
  title: string;
  text: string;
  /** عکس، یا چیدمانی که به‌جای عکس می‌آید */
  photo?: { src: string; alt: string };
  scene?: ReactNode;
};

const rail = ['polo-ivory', 'half-zip-burgundy', 'hoodie-navy'] as const;

export const slides: readonly [Slide, ...Slide[]] = [
  {
    id: 'brand',
    tab: 'دوپامین کیست؟',
    title: 'دوپامین، تولیدی پوشاک مردانه در مشهد',
    text: 'دورس، هودی، پیراهن، کاپشن و شلوار کژوال مردانه را خودمان تولید می‌کنیم و عمده به بوتیک‌ها و آنلاین‌شاپ‌های سراسر کشور می‌دهیم.',
    photo: {
      src: '/images/brand/navy-trouser',
      alt: 'مردی با شلوار سورمه‌ای و تی‌شرت سفید کنار دیواری با نوشته‌ی DOPAMINE',
    },
  },
  {
    id: 'making',
    tab: 'خرید بدون واسطه',
    title: 'خرید مستقیم از تولیدکننده',
    text: 'بین ما و فروشگاه شما واسطه‌ای نیست. قیمت همکاری، رنگ‌بندی و موجودی هر مدل را مستقیم از واحد فروش دوپامین بگیرید.',
    photo: {
      src: '/images/brand/shirt-stack',
      alt: 'پیراهن‌های تاشده‌ی مردانه با برچسب دوپامین روی یقه',
    },
  },
  {
    id: 'boutique',
    tab: 'همکاری با بوتیک',
    title: 'بازار فروشگاهتان حفظ می‌شود',
    text: 'طبق سیاست همکاری دوپامین، به فروشگاه رقیب در همان پاساژ جنس نمی‌دهیم. مدل‌های پرفروش را هم دوباره شارژ می‌کنیم.',
    scene: (
      <div className={styles.scene} role="img" aria-label="سه لباس دوپامین روی رگال">
        <RailBar onBlue className={styles.sceneBar} />
        {rail.map((image) => (
          <div key={image} className={styles.sceneItem}>
            <RailPeg className={styles.scenePeg} />
            <Garment image={image} sizes="(max-width: 820px) 45vw, 320px" />
          </div>
        ))}
      </div>
    ),
  },
];
