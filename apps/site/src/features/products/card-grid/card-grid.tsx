import type { ReactNode } from 'react';
import type { Tone } from '@/features/catalog';
import { findProduct } from '../find-product';
import { ModelCard } from '../model-card/model-card';
import { ShirtCard } from '../shirt-card/shirt-card';
import styles from './card-grid.module.css';

/** شبکه‌ی کارت‌ها: دسکتاپ ۴، تبلت ۳ و گوشی ۲ ستون */
export function CardGrid({ children }: { children: ReactNode }) {
  return <ul className={styles.grid}>{children}</ul>;
}

/** کارت هر محصول از روی نشانی‌اش؛ لباس روی رگال یا پیراهن اسم‌دار */
export function ProductCard({ slug, tone, eager }: { slug: string; tone?: Tone; eager?: boolean }) {
  const product = findProduct(slug);
  if (!product) return null;
  if ('shirt' in product) return <ShirtCard shirt={product.shirt} />;
  return <ModelCard colors={product.colors} tone={tone} eager={eager} />;
}
