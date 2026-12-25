import { PageHead } from '@/components/page-head/page-head';
import styles from './privacy-page.module.css';

const parts = [
  {
    title: 'رگال من کجا ذخیره می‌شود؟',
    text: 'فهرست لباس‌هایی که به رگال من اضافه می‌کنید در مرورگر خودتان می‌ماند و برای ما فرستاده نمی‌شود. با پاک کردن داده‌های مرورگر، این فهرست هم پاک می‌شود.',
  },
  {
    title: 'فرم معرفی فروشگاه چه می‌کند؟',
    text: 'نوشته‌های شما را به یک پیام تلگرام تبدیل می‌کند و در سایت نگه نمی‌دارد. پیام فقط وقتی به ما می‌رسد که خودتان آن را در تلگرام بفرستید.',
  },
  {
    title: 'چه چیزی از بازدید شما ثبت می‌کنیم؟',
    text: 'سایت حساب کاربری ندارد و از کوکی تبلیغاتی یا ابزار آمارگیری استفاده نمی‌کند.',
  },
];

export function PrivacyPage() {
  return (
    <>
      <PageHead
        path={[{ label: 'حریم خصوصی', href: '/privacy' }]}
        title="حریم خصوصی"
        lead="این سایت اطلاعات شما را جمع نمی‌کند. اینجا نوشته‌ایم هر بخش دقیقاً با نوشته‌ها و انتخاب‌هایتان چه می‌کند."
      />
      <section className={styles.section}>
        {parts.map(({ title, text }) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
