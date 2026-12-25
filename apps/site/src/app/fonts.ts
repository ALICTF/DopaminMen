import localFont from 'next/font/local';

/** یک فایل متغیر برای همه‌ی وزن‌ها؛ فقط حروف فارسی و لاتین لازم داخلش مانده است. */
export const estedad = localFont({
  src: '../assets/fonts/estedad-variable.woff2',
  weight: '400 900',
  variable: '--font-estedad',
  display: 'swap',
  // فونت جایگزین خودکار Next با حروف لاتین تنظیم می‌شود؛ جایگزین فارسی در tokens.css است
  adjustFontFallback: false,
});
