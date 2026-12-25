/**
 * کدهای نمونه؛ در کانال کدی برای مدل‌ها اعلام نشده است. تا رسیدن کد واقعی، همه‌جا با
 * برچسب «کد نمونه» دیده می‌شوند و در پیام فروش، گوگل و llms.txt نمی‌آیند.
 */
const codes: Record<string, string> = {
  'polo-sweatshirt': 'DP-101',
  'half-zip-sweatshirt': 'DP-102',
  'fit-shirt': 'DP-103',
  'dopamine-hoodie': 'DP-201',
  'hybrid-hoodie': 'DP-202',
  'lamer-shirt': 'DP-301',
  'arash-shirt': 'DP-311',
  'jacob-shirt': 'DP-312',
  'arsham-shirt': 'DP-313',
  'arad-shirt': 'DP-314',
  'parand-shirt': 'DP-315',
  'hoorash-shirt': 'DP-316',
  'mahan-shirt': 'DP-317',
  'kasra-shirt': 'DP-318',
  'corduroy-trousers': 'DP-401',
  'footer-trousers': 'DP-402',
  'hardware-trousers': 'DP-403',
  'torino-trousers': 'DP-404',
  'lamer-jacket': 'DP-501',
  'lamer-trench': 'DP-502',
};

export const CODE_LABEL = 'کد نمونه';
export const codeOf = (slug: string) => codes[slug] ?? '';
