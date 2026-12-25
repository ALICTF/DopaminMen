import type { GarmentImage } from '@/components/garment';

export type GarmentKind =
  'polo' | 'half-zip' | 'fit-shirt' | 'hoodie' | 'jacket' | 'overshirt' | 'trouser';

/** خانواده‌ی رنگ، برای فیلتر */
export type Tone = 'dark' | 'light' | 'blue' | 'green' | 'brown' | 'red';

export type Garment = {
  id: GarmentImage;
  /** نشانی صفحه‌ی مدل؛ رنگ‌های یک مدل نشانی یکسان دارند */
  model: string;
  tone: Tone;
  /** رنگ پارچه، برداشته‌شده از خود عکس */
  swatch: string;
  kind: GarmentKind;
  name: string;
  color: string;
  fabric?: string;
  /** برش و دوخت، در یک خط */
  detail: string;
  sizes?: string;
  pack?: string;
};

export type NamedShirt = {
  id: string;
  name: string;
  /** آنچه در عکس دیده می‌شود */
  look: string;
  tone: Tone;
  fabric?: string;
  sizes: string;
};
