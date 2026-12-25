import { ButtonLink } from '@dopamine/ui';
import { contact } from '@/config/site';
import styles from './faq.module.css';
import { questions } from './questions';

type Props = {
  title?: string;
  items?: readonly (typeof questions)[number][];
};

export function Faq({ title = 'سؤال‌های رایج بوتیک‌داران', items = questions }: Props) {
  return (
    <section className={styles.section} id="faq">
      <div className={styles.side}>
        <h2 className={styles.title}>{title}</h2>
        <p>سؤال دیگری دارید؟ با واحد فروش دوپامین تماس بگیرید یا در تلگرام پیام بدهید.</p>
        <div className={styles.actions}>
          <ButtonLink dir="ltr" href={contact.phone.href}>
            {contact.phone.display}
          </ButtonLink>
          <ButtonLink tone="outline" href={contact.salesTelegram} target="_blank" rel="noopener">
            پیام در تلگرام
          </ButtonLink>
        </div>
      </div>
      <div className={styles.list}>
        {items.map(({ question, answer }, index) => (
          <details key={question} className={styles.item} open={index === 0}>
            <summary>
              <h3>{question}</h3>
              <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M2 10h16" />
                <path d="M10 2v16" />
              </svg>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
