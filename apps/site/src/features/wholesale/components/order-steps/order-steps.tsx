import { cx } from '@dopamine/ui';
import styles from './order-steps.module.css';

const steps = [
  {
    title: 'مدل‌های فروشگاهتان را انتخاب کنید',
    text: 'مدل‌هایی را که پسندیدید به «رگال من» اضافه کنید. رگال پایین همه‌ی صفحه‌ها می‌ماند و با بستن سایت پاک نمی‌شود. پیراهن‌های اسم‌دار را از صفحه‌ی خودشان استعلام کنید.',
  },
  {
    title: 'قیمت همکاری را بگیرید',
    text: '«استعلام قیمت» را بزنید. پیامی با نام و رنگ همان مدل‌ها در تلگرام آماده است؛ ارسالش کنید تا قیمت و موجودی را اعلام کنیم.',
  },
  {
    title: 'سفارش را ثبت کنید',
    text: 'تعداد پک‌ها را با واحد فروش هماهنگ کنید و روش ارسال را انتخاب کنید: تیپاکس، پست پیشتاز یا باربری.',
  },
];

/** سه قدم سفارش؛ ترتیب مهم است، پس شماره دارد. */
export function OrderSteps({ className }: { className?: string }) {
  return (
    <section className={cx(styles.section, className)}>
      <h2 className={styles.title}>سفارش عمده در سه قدم</h2>
      <ol className={styles.steps}>
        {steps.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
