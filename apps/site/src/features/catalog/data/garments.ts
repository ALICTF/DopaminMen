import type { Garment, GarmentKind } from '../types';

// داده‌ی موقت از کانال تلگرام؛ با آماده شدن بک‌اند، همین شکل از API می‌آید.
type Model = Pick<Garment, 'model' | 'kind' | 'name' | 'fabric' | 'detail' | 'sizes' | 'pack'>;

const MAKAN = 'سه‌نخ ماکان';
const polo: Model = {
  kind: 'polo',
  model: 'polo-sweatshirt',
  name: 'دورس پلوشرت',
  fabric: MAKAN,
  detail: 'یقه‌ی پیراهنی با رنگ متفاوت و سرشانه‌ی افتاده',
  sizes: '۳ سایز',
};
const halfZip: Model = {
  kind: 'half-zip',
  model: 'half-zip-sweatshirt',
  name: 'دورس نیم‌زیپ',
  fabric: MAKAN,
  detail: 'زیپ کوتاه، یقه‌ی برگردان و نوار سفید روی سینه',
  sizes: '۳ سایز',
};
const hoodie: Model = {
  kind: 'hoodie',
  model: 'dopamine-hoodie',
  name: 'هودی دوپامین',
  fabric: MAKAN,
  detail: 'یقه‌ی هفت، کلاه بنددار و سرشانه‌ی افتاده',
  sizes: 'XL و 2XL',
};
const corduroy: Model = {
  kind: 'trouser',
  model: 'corduroy-trousers',
  name: 'شلوار مخمل کبریتی',
  fabric: 'مخمل کبریتی',
  detail: 'کمر پیله‌دار و پاچه‌ی راسته',
  pack: '۵ تایی',
};

const fitShirt: Model = {
  kind: 'fit-shirt',
  model: 'fit-shirt',
  name: 'فیت‌شرت یقه‌گرد',
  detail: 'آستین‌بلند، یقه‌ی گرد با دو دکمه',
  sizes: '۲ سایز',
  pack: '۴ عددی',
};

/** به ترتیب چیدمان روی رگال */
export const garments: readonly Garment[] = [
  { id: 'polo-ivory', tone: 'light', swatch: '#f0e9e0', color: 'استخوانی', ...polo },
  { id: 'polo-charcoal', tone: 'dark', swatch: '#4c4c48', color: 'نوک‌مدادی', ...polo },
  { id: 'half-zip-burgundy', tone: 'red', swatch: '#551517', color: 'زرشکی', ...halfZip },
  {
    id: 'trench-brown',
    tone: 'brown',
    swatch: '#4a2f1f',
    kind: 'jacket',
    model: 'lamer-trench',
    name: 'ترنچ‌کت لامر',
    color: 'قهوه‌ای',
    fabric: 'لامر',
    detail: 'یقه‌ی انگلیسی، چهار دکمه و فرم کراپ',
    sizes: '۱ و ۲',
  },
  { id: 'hoodie-navy', tone: 'blue', swatch: '#1e2539', color: 'سورمه‌ای', ...hoodie },
  { id: 'corduroy-navy', tone: 'blue', swatch: '#232734', color: 'سورمه‌ای', ...corduroy },
  { id: 'polo-matcha', tone: 'green', swatch: '#bdbca8', color: 'سبز ماچا', ...polo },
  { id: 'fit-shirt-white', tone: 'light', swatch: '#e6e2db', color: 'سفید', ...fitShirt },
  {
    id: 'lamer-jacket-ivory',
    tone: 'light',
    swatch: '#c2b4a6',
    kind: 'jacket',
    model: 'lamer-jacket',
    name: 'کاپشن لامر',
    color: 'استخوانی',
    fabric: 'لامر، آستردار',
    detail: 'یقه‌ی ایستاده، زیپ سرتاسری فلزی و دو جیب کناری',
    sizes: '۳ سایز',
  },
  { id: 'polo-black', tone: 'dark', swatch: '#141415', color: 'مشکی', ...polo },
  { id: 'polo-sky', tone: 'blue', swatch: '#a8c8ea', color: 'آبی آسمانی', ...polo },
  {
    id: 'hardware-trouser-charcoal',
    tone: 'dark',
    swatch: '#383536',
    kind: 'trouser',
    model: 'hardware-trousers',
    name: 'شلوار نیم‌بگ یراق‌دار',
    color: 'مشکی',
    fabric: 'مازاراتی',
    detail: 'یراق فلزی روی کمر، جیب اریب و فرم نیم‌بگ',
    sizes: '۴۲ تا ۵۰',
  },
  {
    id: 'lamer-shirt-brown',
    tone: 'brown',
    swatch: '#766254',
    kind: 'overshirt',
    model: 'lamer-shirt',
    name: 'پیراهن لامر',
    color: 'قهوه‌ای',
    fabric: 'لامر',
    detail: 'دو جیب دکمه‌دار روی سینه و یقه‌ی برگردان',
    sizes: '۳ سایز',
  },
  { id: 'corduroy-black', tone: 'dark', swatch: '#232324', color: 'مشکی', ...corduroy },
  {
    id: 'hybrid-hoodie-navy',
    tone: 'blue',
    swatch: '#29324f',
    kind: 'hoodie',
    model: 'hybrid-hoodie',
    name: 'هودی ترکیبی',
    color: 'سورمه‌ای',
    detail: 'نمای لایه‌ای با یقه‌ی هفت و لبه‌ی سفید، بدون بند کلاه',
    sizes: '۱ و ۲',
  },
  { id: 'hoodie-brown', tone: 'brown', swatch: '#503c35', color: 'قهوه‌ای', ...hoodie },
  {
    id: 'torino-trouser-cream',
    tone: 'light',
    swatch: '#cfc4b8',
    kind: 'trouser',
    model: 'torino-trousers',
    name: 'شلوار تورینو پاگون‌دار',
    color: 'کرمی',
    detail: 'پاگون دکمه‌دار روی کمر و جلوی پیله‌دار',
    sizes: '۴۰ تا ۴۸',
    pack: '۶ عددی',
  },
  { id: 'polo-blue', tone: 'blue', swatch: '#93a1ad', color: 'آبی', ...polo },
  {
    id: 'footer-trouser-grey',
    tone: 'dark',
    swatch: '#3e3d3b',
    kind: 'trouser',
    model: 'footer-trousers',
    name: 'شلوار فوتر',
    color: 'طوسی',
    fabric: 'فوتر گرم‌بالا',
    detail: 'کمر پیله‌دار، خط اتو و پاچه‌ی راسته',
    sizes: '۴۰ تا ۴۸',
    pack: '۵ تایی',
  },
  { id: 'hoodie-ivory', tone: 'light', swatch: '#dcd3c6', color: 'استخوانی', ...hoodie },
  { id: 'half-zip-black', tone: 'dark', swatch: '#111111', color: 'مشکی', ...halfZip },
  { id: 'fit-shirt-black', tone: 'dark', swatch: '#18181b', color: 'مشکی', ...fitShirt },
  { id: 'polo-taupe', tone: 'brown', swatch: '#847264', color: 'نسکافه‌ای', ...polo },
  { id: 'polo-sage', tone: 'green', swatch: '#a2aaa0', color: 'سبز سدری', ...polo },
];

const byId = new Map(garments.map((garment) => [garment.id as string, garment]));

export const findGarment = (id: string) => byId.get(id);

export function getGarment(id: Garment['id']): Garment {
  const garment = byId.get(id);
  if (!garment) throw new Error(`لباس «${id}» در کاتالوگ نیست.`);
  return garment;
}

export const garmentTitle = ({ name, color }: Pick<Garment, 'name' | 'color'>) =>
  `${name}، ${color}`;

/** همه‌ی رنگ‌های یک مدل، به ترتیب رگال */
export const colorsOf = (model: string) => garments.filter((garment) => garment.model === model);

export const garmentHref = ({ model, id }: Pick<Garment, 'model' | 'id'>) =>
  `/product/${model}#${id}`;

export const isTrouser = (kind: GarmentKind) => kind === 'trouser';
