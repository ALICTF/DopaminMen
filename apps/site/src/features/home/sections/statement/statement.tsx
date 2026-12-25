import { ButtonLink } from '@dopamine/ui';
import { EmptyHanger, Garment, RailBar, RailPeg } from '@/components/garment';
import { SiteLink } from '@/components/site-link';
import { Swing } from '@/components/swing/swing';
import styles from './statement.module.css';

export function Statement() {
  return (
    <section className={styles.section}>
      <RailBar onBlue className={styles.bar} />
      <div className={styles.empties} aria-hidden="true">
        <EmptyHanger className={styles.empty} />
        <EmptyHanger className={styles.empty} />
        <EmptyHanger className={styles.empty} />
      </div>
      <div className={styles.text}>
        <h2 className={styles.title}>رگال شما به انتخاب درست نیاز دارد.</h2>
        <p className={styles.lead}>
          هر رگال بخشی از سرمایه‌ی فروشگاه شماست. در دوپامین، طراحی را از نیاز بازار شروع می‌کنیم؛
          چون هدف پر کردن رگال نیست، فروش رفتن لباس‌هاست.
        </p>
        <div className={styles.actions}>
          <ButtonLink as={SiteLink} tone="paper" size="lg" href="/wholesale#shop">
            درخواست همکاری
          </ButtonLink>
          <SiteLink href="/about">درباره‌ی دوپامین</SiteLink>
        </div>
      </div>
      <div
        className={styles.figure}
        role="img"
        aria-label="دورس نیم‌زیپ زرشکی با نوار سفید روی چوب‌لباسی"
      >
        <RailPeg className={styles.peg} />
        <Swing className={styles.garment}>
          <Garment image="half-zip-burgundy" sizes="(max-width: 820px) 80vw, 600px" />
        </Swing>
      </div>
    </section>
  );
}
