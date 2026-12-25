import { ButtonLink } from '@dopamine/ui';
import { PageHead } from '@/components/page-head/page-head';
import { SiteLink } from '@/components/site-link';
import { contact, otherContact } from '@/config/site';
import styles from './contact-page.module.css';

const mapOf = (name: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} میدان ۱۷ شهریور مشهد`)}`;

export function ContactPage() {
  return (
    <>
      <PageHead
        path={[{ label: 'تماس', href: '/contact' }]}
        title="تماس با واحد فروش دوپامین"
        lead="برای دریافت قیمت همکاری، استعلام موجودی و ثبت سفارش عمده با ما در ارتباط باشید."
      >
        <ul className={styles.ways}>
          <li className={styles.phone}>
            <h2>تلفن فروش</h2>
            <p>برای مشاوره‌ی خرید و پیگیری سفارش.</p>
            <ButtonLink tone="paper" size="lg" dir="ltr" href={contact.phone.href}>
              {contact.phone.display}
            </ButtonLink>
          </li>
          <li>
            <h2>تلگرام فروش</h2>
            <p>اسم محصول را بفرستید تا قیمت و موجودی اعلام شود.</p>
            <ButtonLink
              tone="blue"
              size="lg"
              href={contact.salesTelegram}
              target="_blank"
              rel="noopener"
            >
              پیام در تلگرام
            </ButtonLink>
          </li>
          <li>
            <h2>کانال تلگرام</h2>
            <p>مدل‌های جدید، شارژ مجدد و خبر موجودی را اینجا ببینید.</p>
            <ButtonLink
              tone="outline"
              size="lg"
              href={contact.channelTelegram}
              target="_blank"
              rel="noopener"
            >
              دیدن کانال
            </ButtonLink>
          </li>
          <li>
            <h2>بله، روبیکا و اینستاگرام</h2>
            <p>
              اگر به تلگرام دسترسی ندارید، در بله به <bdi dir="ltr">{otherContact.bale}</bdi> یا در
              روبیکا به <bdi dir="ltr">{otherContact.rubika}</bdi> پیام بدهید.
            </p>
            <div className={styles.links}>
              <ButtonLink
                tone="outline"
                href={otherContact.channelBale}
                target="_blank"
                rel="noopener"
              >
                کانال بله
              </ButtonLink>
              <ButtonLink
                tone="outline"
                href={otherContact.instagram}
                target="_blank"
                rel="noopener"
              >
                صفحه‌ی اینستاگرام
              </ButtonLink>
            </div>
          </li>
        </ul>
      </PageHead>

      <section className={styles.offices}>
        <h2 className={styles.title}>دفترهای ما در مشهد</h2>
        <p className={styles.lead}>
          هر دو دفتر در میدان ۱۷ شهریور است. قبل از مراجعه، موجودی مدل موردنظرتان را از واحد فروش
          استعلام کنید.
        </p>
        <ul>
          {contact.offices.map(({ name, address }) => (
            <li key={name}>
              <h3>{name}</h3>
              <address>{address}</address>
              <ButtonLink tone="outline" href={mapOf(name)} target="_blank" rel="noopener">
                جست‌وجو در نقشه
              </ButtonLink>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.shop}>
        <h2 className={styles.title}>اولین خریدتان از دوپامین است؟</h2>
        <p className={styles.lead}>
          شرایط همکاری را بخوانید و فروشگاهتان را با یک فرم کوتاه معرفی کنید.
        </p>
        <ButtonLink as={SiteLink} size="lg" href="/wholesale">
          راهنمای خرید عمده
        </ButtonLink>
      </section>
    </>
  );
}
