import type { Garment, NamedShirt } from '../types';
import { isTrouser } from './garments';
import sizes from './gallery-sizes.json';

export type Photo = { src: string; alt: string; width: number; height: number };
type Name = keyof typeof sizes;

/**
 * عکس‌های دیگر هر مدل، بریده از عکس‌های کانال با tools/garment-studio/cut_gallery.py.
 * نام هر عکس با نشانی مدل یا id پیراهن شروع می‌شود. این فایل به کد مرورگر نمی‌رود.
 */
const extras: Partial<Record<Name, string>> = {
  'dopamine-hoodie-grey': 'هودی دوپامین، رنگ طوسی',
  'corduroy-trousers-brick': 'شلوار مخمل کبریتی، رنگ آجری',
  'lamer-shirt-cream': 'پیراهن لامر، رنگ کرم',
  'lamer-shirt-grey': 'پیراهن لامر دو جیب، رنگ نوک‌مدادی',
  'lamer-shirt-collar': 'یقه‌ی پیراهن لامر از نزدیک',
  'lamer-shirt-button': 'دکمه‌ی سرآستین و بافت پارچه‌ی پیراهن لامر',
  'lamer-jacket-navy': 'کاپشن لامر، رنگ سورمه‌ای',
  'lamer-jacket-collar': 'یقه‌ی کشباف و زیپ کاپشن لامر',
  'lamer-jacket-zip': 'زیپ فلزی و آستر کاپشن لامر',
  'lamer-jacket-colors': 'چهار رنگ کاپشن لامر روی رگال',
  'lamer-trench-rack': 'ترنچ‌کت لامر قهوه‌ای روی چوب‌لباسی',
  'lamer-trench-collar': 'یقه‌ی انگلیسی و آستر ترنچ‌کت لامر',
  'lamer-trench-buttons': 'چهار دکمه و جیب ترنچ‌کت لامر',
  'hybrid-hoodie-neck': 'یقه‌ی هفت و لایه‌ی سفید هودی ترکیبی',
  'hybrid-hoodie-cuff': 'سرآستین و لبه‌ی سفید هودی ترکیبی',
  'fit-shirt-colors': 'فیت‌شرت یقه‌گرد در دو رنگ مشکی و سفید',
  'fit-shirt-rack': 'فیت‌شرت یقه‌گرد سفید روی چوب‌لباسی',
  'hardware-trousers-waist': 'کمر و یراق فلزی شلوار نیم‌بگ',
  'hardware-trousers-pocket': 'جیب اریب شلوار نیم‌بگ یراق‌دار',
  'torino-trousers-rack': 'شلوار تورینو کرمی روی گیره',
  'torino-trousers-waist': 'پاگون کمر شلوار تورینو',
  'torino-trousers-cuff': 'پاچه‌ی پاگون‌دار شلوار تورینو',
  'arash-close': 'یقه و پارچه‌ی پیراهن آرش از نزدیک',
  'jacob-blue': 'پیراهن ژاکوب، رنگ آبی کاربنی',
  'jacob-grey': 'پیراهن ژاکوب، رنگ طوسی تیره',
  'arsham-pink': 'پیراهن آرشام، رنگ صورتی چرک',
  'arad-green': 'پیراهن آراد، رنگ سبز صدری',
  'arad-cream': 'پیراهن آراد، رنگ کرم',
  'parand-close': 'یقه و راه‌راه پیراهن پرند از نزدیک',
  'hoorash-close': 'یقه و پارچه‌ی پیراهن هورش از نزدیک',
  'mahan-close': 'یقه و پارچه‌ی پیراهن ماهان از نزدیک',
  'kasra-white': 'پیراهن کسرا، رنگ سفید',
  'kasra-matcha': 'پیراهن کسرا، رنگ سبز ماچا',
  'kasra-black': 'پیراهن کسرا، رنگ مشکی',
  'kasra-sky': 'پیراهن کسرا، رنگ آبی آسمانی',
  'kasra-burgundy': 'پیراهن کسرا، رنگ زرشکی',
  'kasra-navy': 'پیراهن کسرا، رنگ سورمه‌ای',
};

function photo(name: string, alt: string): Photo[] {
  const size = sizes[name as Name];
  return size ? [{ src: `/images/gallery/${name}`, alt, width: size[0]!, height: size[1]! }] : [];
}

const extrasOf = (owner: string) =>
  Object.entries(extras).flatMap(([name, alt]) =>
    name.startsWith(`${owner}-`) ? photo(name, alt) : [],
  );

export const shirtPhotos = ({ id }: NamedShirt) => extrasOf(id);

/** اول عکس‌های همین رنگ، بعد عکس‌های مشترک مدل */
export function garmentPhotos({ id, name, color, kind, model }: Garment): Photo[] {
  const parts = isTrouser(kind)
    ? { waist: 'کمر', hem: 'پاچه‌ی' }
    : { collar: kind === 'hoodie' ? 'کلاه و یقه‌ی' : 'یقه‌ی', cuff: 'سرآستین' };
  return [
    ...photo(`${id}-flat`, `${name}، رنگ ${color}`),
    ...Object.entries(parts).flatMap(([part, label]) =>
      photo(`${id}-${part}`, `${label} ${name}، رنگ ${color}، از نزدیک`),
    ),
    ...extrasOf(model),
  ];
}
