import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { buyingQuestions } from '@/features/wholesale';
import { WholesalePage } from '@/features/wholesale-page';
import { faqGraph } from '../structured-data';

export const metadata: Metadata = {
  title: 'خرید عمده پوشاک مردانه از تولیدی',
  description:
    'شرایط خرید عمده از پوشاک دوپامین: فروش با پک، ارسال ۲ تا ۷ روزه به سراسر کشور، قیمت همکاری با استعلام و فرم معرفی فروشگاه.',
  alternates: { canonical: '/wholesale' },
};

export default function Page() {
  return (
    <>
      <JsonLd data={faqGraph('/wholesale', buyingQuestions)} />
      <WholesalePage />
    </>
  );
}
