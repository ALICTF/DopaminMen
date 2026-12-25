import { type Garment, garmentTitle } from '@/features/catalog';
import { salesMessage } from '@/lib/telegram';

/** پیام آماده‌ی استعلام در تلگرام فروش */
export const inquiryLink = (items: readonly Garment[]): string =>
  salesMessage(
    ['سلام، قیمت و موجودی این مدل‌ها را می‌خواستم:', ...items.map(garmentTitle)].join('\n'),
  );
