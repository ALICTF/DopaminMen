const url = process.env.NEXT_PUBLIC_SITE_URL ?? '';

/** پیشوند نشانی در نسخه‌ی آزمایشی GitHub Pages؛ روی دامنه‌ی اصلی خالی است */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const site = {
  name: 'دوپامین',
  latinName: 'DOPAMINE',
  /** نام کامل، تا با هورمون دوپامین اشتباه نشود */
  brandName: 'پوشاک دوپامین',
  title: 'تولیدی پوشاک مردانه در مشهد، فروش عمده به بوتیک | پوشاک دوپامین',
  description:
    'پوشاک دوپامین تولیدکننده‌ی لباس کژوال مردانه در مشهد است؛ عرضه‌ی عمده و مستقیم دورس، هودی، پیراهن، کاپشن و شلوار به بوتیک‌ها و آنلاین‌شاپ‌های سراسر کشور.',
  products: ['دورس مردانه', 'هودی مردانه', 'پیراهن مردانه', 'کاپشن مردانه', 'شلوار مردانه'],
  slogan: 'وقتی انرژی استایل می‌شود',
  url: url || 'http://localhost:3000',
  /** تا نشانی نهایی تنظیم نشود، سایت برای گوگل بسته می‌ماند؛ نسخه‌ی آزمایشی هم بسته است. */
  indexable: url !== '' && basePath === '',
} as const;

export const contact = {
  phone: { display: '۰۹۱۵ ۲۷۰ ۸۳۹۹', href: 'tel:+989152708399', e164: '+989152708399' },
  salesTelegram: 'https://t.me/tolidi_dopamine',
  channelTelegram: 'https://t.me/dopaminestyle',
  offices: [
    { name: 'پاساژ افشار ۱', address: 'مشهد، میدان ۱۷ شهریور، طبقه‌ی مثبت یک، پلاک ۴۶' },
    { name: 'مجتمع آسمان ۲', address: 'مشهد، میدان ۱۷ شهریور، طبقه‌ی مثبت یک، پلاک ۴۱۵' },
  ],
} as const;

/** جدا از contact تا به کد مرورگر نرود */
export const otherContact = {
  bale: '@dopamine_ad2026',
  rubika: '@Tolidi_Doppamin',
  channelBale: 'https://ble.ir/tolidi_doppamin',
  instagram: 'https://www.instagram.com/tolidiposhak_dopamine/',
} as const;

export const mainNav = [
  { label: 'محصولات', href: '/products' },
  { label: 'پیراهن‌ها', href: '/category/shirts' },
  { label: 'شرایط همکاری', href: '/wholesale' },
  { label: 'درباره‌ی دوپامین', href: '/about' },
  { label: 'تماس', href: '/contact' },
] as const;
