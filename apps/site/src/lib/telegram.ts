import { contact } from '@/config/site';

/** پیوند تلگرام فروش با پیام آماده */
export const salesMessage = (text: string) =>
  `${contact.salesTelegram}?text=${encodeURIComponent(text)}`;
