import type { Metadata } from 'next';
import { PrivacyPage } from '@/features/company';

export const metadata: Metadata = {
  title: 'حریم خصوصی',
  description:
    'سایت دوپامین چه چیزی را در مرورگر شما نگه می‌دارد و با فرم معرفی فروشگاه چه می‌کند.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return <PrivacyPage />;
}
