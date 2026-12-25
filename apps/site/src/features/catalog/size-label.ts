/** «۳ سایز» همان‌طور می‌ماند و «۴۰ تا ۴۸» می‌شود «سایز ۴۰ تا ۴۸» */
export const sizeLabel = (sizes?: string) => {
  if (!sizes) return 'سایز با استعلام';
  return sizes.includes('سایز') ? sizes : `سایز ${sizes}`;
};
