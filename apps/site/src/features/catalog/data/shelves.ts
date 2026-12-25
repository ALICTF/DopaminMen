export type Shelf = { id: string; name: string; slugs: readonly string[] };

/**
 * تب‌های فهرست صفحه‌ی اول، از روی پست‌های کانال (شماره‌ی پست در توضیح هر ردیف).
 * محصولی که کانال صریح نگفته «پرفروش» یا «شارژ شد»، در آن تب نمی‌آید.
 */
export const shelves: readonly Shelf[] = [
  {
    id: 'new',
    name: 'جدیدترین',
    // به ترتیب اولین معرفی در کانال
    slugs: [
      'torino-trousers', // ۷۸۷
      'hybrid-hoodie', // ۷۸۵
      'hardware-trousers', // ۷۵۴
      'fit-shirt', // ۷۵۴
      'lamer-trench', // ۷۴۸
      'dopamine-hoodie', // ۶۸۸
      'footer-trousers', // ۶۶۶
      'polo-sweatshirt', // ۶۶۱
      'half-zip-sweatshirt', // ۶۵۹
      'lamer-jacket', // ۶۵۸
      'lamer-shirt', // ۶۵۳
      'kasra-shirt', // ۵۹۰
      'corduroy-trousers', // ۱۴۸
      'arad-shirt', // ۱۰۱
      'hoorash-shirt', // ۹۳
      'arsham-shirt', // ۳۷
      'parand-shirt', // ۳۲
      'jacob-shirt', // ۲۶
      'arash-shirt', // ۲۱
      'mahan-shirt', // ۶
    ],
  },
  {
    id: 'best',
    name: 'پرفروش‌ترین',
    // ۷۴۲ و ۷۵۰، ۶۵۹، ۵۹۰
    slugs: ['polo-sweatshirt', 'half-zip-sweatshirt', 'kasra-shirt'],
  },
  {
    id: 'restock',
    name: 'شارژ مجدد',
    // ۷۰۵ و ۷۴۲، ۵۹۶
    slugs: ['polo-sweatshirt', 'kasra-shirt'],
  },
];
