/** نوشته‌های هم‌معنی یکی می‌شوند: ي/ی، ك/ک، رقم فارسی و عربی و لاتین، فاصله و نیم‌فاصله */
export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[ؤ]/g, 'و')
    .replace(/[ۀة]/g, 'ه')
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\s\u200c\u200f\u200e\u064b-\u0652_-]/g, '');
