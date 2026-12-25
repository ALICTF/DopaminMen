import type { Metadata } from 'next';
import { AboutPage } from '@/features/company';

export const metadata: Metadata = {
  title: 'درباره‌ی ما، تولیدی پوشاک مردانه در مشهد',
  description:
    'دوپامین تولیدکننده‌ی پوشاک کژوال مردانه در مشهد است و دورس، هودی، پیراهن، کاپشن و شلوار را مستقیم و عمده به بوتیک‌ها و آنلاین‌شاپ‌ها می‌فروشد.',
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutPage />;
}
