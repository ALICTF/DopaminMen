import { ButtonLink } from '@dopamine/ui';
import { SiteLink } from '@/components/site-link';
import { GarmentRail } from './garment-rail';
import styles from './rail-showcase.module.css';

export function RailShowcase() {
  return (
    <section className={styles.section} id="garments">
      <div className={styles.head}>
        <h2 className={styles.title}>برای رگال فروشگاهتان انتخاب کنید</h2>
        <ButtonLink as={SiteLink} tone="outline" href="/products">
          همه‌ی محصولات
        </ButtonLink>
      </div>
      <GarmentRail />
    </section>
  );
}
