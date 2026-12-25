/**
 * رنگ‌هایی که در کانال اعلام شده ولی هنوز عکس جدا ندارند.
 * کلید، نشانی مدل است. جدا از garments نگه داشته می‌شود تا به کد مرورگر نرود.
 */
const byModel: Record<string, readonly string[]> = {
  'dopamine-hoodie': ['طوسی'],
  'corduroy-trousers': ['آجری'],
  'footer-trousers': ['سورمه‌ای'],
  'lamer-jacket': ['مشکی', 'سورمه‌ای', 'قهوه‌ای'],
  'lamer-trench': ['طوسی روشن', 'ذغالی', 'نسکافه‌ای', 'گردویی', 'استخوانی'],
  'hybrid-hoodie': ['آبی آسمانی', 'زرشکی', 'سفید', 'سبز', 'مشکی', 'قهوه‌ای'],
  'hardware-trousers': ['سبز لجنی', 'کرمی تیره', 'قهوه‌ای موکا'],
  'torino-trousers': ['نسکافه‌ای', 'مشکی'],
};

export const otherColorsOf = (model: string) => byModel[model] ?? [];
