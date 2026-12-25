import { ButtonLink } from '@dopamine/ui';
import { EmptyHanger, RailBar } from '@/components/garment';
import { SiteLink } from '@/components/site-link';
import { contact, mainNav } from '@/config/site';
import styles from './site-footer.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <RailBar onBlue className={styles.bar} />
      <div className={styles.hangers} aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <EmptyHanger key={index} className={styles.hanger} />
        ))}
      </div>
      <div>
        <h2 className={styles.title}>ویترینتان را تکمیل کنید</h2>
        <p className={styles.lead}>
          اسم محصول موردنیازتان را بفرستید تا مدل‌های موجود، رنگ‌بندی و قیمت همکاری را برایتان
          بفرستیم.
        </p>
        <div className={styles.actions}>
          <ButtonLink tone="paper" size="lg" dir="ltr" href={contact.phone.href}>
            {contact.phone.display}
          </ButtonLink>
          <ButtonLink
            tone="blue"
            size="lg"
            href={contact.salesTelegram}
            target="_blank"
            rel="noopener"
          >
            پیام در تلگرام
          </ButtonLink>
        </div>
      </div>
      <nav className={styles.links} aria-label="صفحه‌های سایت">
        <h3>صفحه‌ها</h3>
        <ul>
          {mainNav.map(({ label, href }) => (
            <li key={href}>
              <SiteLink href={href}>{label}</SiteLink>
            </li>
          ))}
          <li>
            <SiteLink href="/privacy">حریم خصوصی</SiteLink>
          </li>
        </ul>
      </nav>
      <div className={styles.offices}>
        <h3>دفترهای ما</h3>
        <ul>
          {contact.offices.map(({ name, address }) => (
            <li key={name}>
              <b>{name}</b>
              {address}
            </li>
          ))}
          <li>
            <a href={contact.channelTelegram} target="_blank" rel="noopener">
              کانال تلگرام دوپامین
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
