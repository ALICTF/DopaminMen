import { ButtonLink } from '@dopamine/ui';
import type { Metadata } from 'next';
import { MessagePage } from '@/components/message-page/message-page';
import { SiteLink } from '@/components/site-link';

export const metadata: Metadata = { title: 'صفحه پیدا نشد' };

export default function NotFound() {
  return (
    <MessagePage
      title="این صفحه پیدا نشد"
      text="شاید نشانی را اشتباه وارد کرده‌اید یا این صفحه دیگر در سایت نیست."
      action={
        <ButtonLink as={SiteLink} href="/products">
          مشاهده‌ی محصولات
        </ButtonLink>
      }
    />
  );
}
