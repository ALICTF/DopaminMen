export type ShirtFacts = {
  colors?: readonly string[];
  sizeCount?: string;
  /** قد لباس */
  length?: string;
  minimum?: string;
};

/**
 * مشخصات کامل پیراهن‌های اسم‌دار، از پست‌های کانال (شماره‌ی پست کنار هر ردیف).
 * جدا از shirts نگه داشته می‌شود تا به کد مرورگر نرود.
 */
const byShirt: Record<string, ShirtFacts> = {
  // ۲۱
  arash: {
    colors: ['سفید', 'مشکی', 'سورمه‌ای', 'بنفش', 'آبی آسمانی', 'صورتی'],
    sizeCount: '۴ سایز',
    length: '۷۲ سانتی‌متر',
  },
  // ۲۶
  jacob: {
    colors: ['سفید', 'آبی کاربنی', 'طوسی تیره'],
    sizeCount: '۲ سایز',
    length: '۷۲ سانتی‌متر',
  },
  // ۳۷
  arsham: {
    colors: ['صورتی چرک', 'سبز ماچا', 'خاکی'],
    sizeCount: '۲ سایز',
    length: '۷۲ سانتی‌متر',
  },
  // ۱۰۱
  arad: { colors: ['سبز صدری', 'مشکی', 'کرم'], sizeCount: '۳ سایز', length: '۷۲ سانتی‌متر' },
  // ۳۲
  parand: { colors: ['آبی', 'طوسی', 'مشکی'], sizeCount: '۲ سایز', length: '۷۲ سانتی‌متر' },
  // ۹۳
  hoorash: {
    colors: ['قهوه‌ای سوخته', 'قهوه‌ای بلوطی', 'قهوه‌ای موکا', 'آبی آسمانی'],
    sizeCount: '۲ سایز',
    length: '۷۳ سانتی‌متر',
  },
  // ۶
  mahan: { colors: ['مشکی'], sizeCount: '۲ سایز', length: '۷۲ سانتی‌متر' },
  // ۵۹۰، ۵۹۶ و ۵۹۸
  kasra: {
    colors: ['سبز ماچا', 'قهوه‌ای', 'سفید', 'مشکی', 'آبی آسمانی', 'زرشکی', 'سورمه‌ای'],
    minimum: '۶ عدد',
  },
};

export const shirtFactsOf = (id: string): ShirtFacts => byShirt[id] ?? {};
