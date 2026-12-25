import { ButtonLink } from '@dopamine/ui';
import { SiteLink } from '@/components/site-link';
import { contact } from '@/config/site';
import { terms } from './terms';
import styles from './terms-label.module.css';

/** چهار شرط خرید، هر کدام روی یک برچسب لباس */
export function TermsLabel({ more = false }: { more?: boolean }) {
  return (
    <section className={styles.section} id="terms">
      <div className={styles.head}>
        <h2 className={styles.title}>شرایط خرید عمده</h2>
        <p className={styles.lead}>
          چهار نکته‌ای که قبل از خرید عمده از دوپامین باید بدانید. اگر سؤالی داشتید، به واحد فروش
          پیام بدهید.
        </p>
      </div>
      <ul className={styles.labels}>
        {terms.map(({ title, text, icon }) => (
          <li key={title}>
            <svg
              viewBox="0 0 56 56"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {icon}
            </svg>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        {more && (
          <ButtonLink as={SiteLink} href="/wholesale">
            راهنمای خرید عمده
          </ButtonLink>
        )}
        <ButtonLink tone="outline" href={contact.salesTelegram} target="_blank" rel="noopener">
          سؤال در تلگرام
        </ButtonLink>
      </div>
    </section>
  );
}
