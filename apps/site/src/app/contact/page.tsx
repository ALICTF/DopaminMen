import type { Metadata } from 'next';
import { ContactPage } from '@/features/company';

export const metadata: Metadata = {
  title: 'تماس و نشانی دفترها',
  description:
    'تلفن و تلگرام فروش پوشاک دوپامین و نشانی دو دفتر آن در میدان ۱۷ شهریور مشهد، پاساژ افشار ۱ و مجتمع آسمان ۲.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactPage />;
}
