import { SiteLink } from '@/components/site-link';
import styles from './terms-strip.module.css';

/** خلاصه‌ی شرایط، از همان متن‌های صفحه‌ی خرید عمده */
const items = [
  {
    title: 'فقط عمده، با پک',
    text: 'فروش تکی نداریم',
    icon: 'M8 18 28 8l20 10v21L28 49 8 39zM8 18l20 10 20-10M28 28v21',
  },
  {
    title: 'حفظ بازار شما',
    text: 'به رقیب همان پاساژ جنس نمی‌دهیم',
    icon: 'M7 48V24l8-14h26l8 14v24zM7 24h42M21 48V34h14v14',
  },
  {
    title: 'ارسال به سراسر کشور',
    text: 'معمولاً ۲ تا ۷ روزه',
    icon: 'M4 14h30v25H4zM34 23h11l7 9v7H34zM10 42a5 5 0 1 0 10 0 5 5 0 1 0-10 0M37 42a5 5 0 1 0 10 0 5 5 0 1 0-10 0',
  },
  {
    title: 'قیمت همکاری',
    text: 'با استعلام از واحد فروش',
    icon: 'M27 6h22v22L27 50 6 28zM35 16a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  },
];

/** شرایط خرید در یک نگاه، بلافاصله بعد از معرفی */
export function TermsStrip() {
  return (
    <section className={styles.section} aria-label="خلاصه‌ی شرایط خرید">
      <ul className={styles.items}>
        {items.map(({ title, text, icon }) => (
          <li key={title}>
            <svg viewBox="0 0 56 56" aria-hidden="true">
              <path d={icon} />
            </svg>
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <SiteLink className={styles.more} href="/wholesale">
        همه‌ی شرایط خرید عمده
      </SiteLink>
    </section>
  );
}
