import { ButtonLink } from '@dopamine/ui';
import { PageHead } from '@/components/page-head/page-head';
import { SiteLink } from '@/components/site-link';
import { buyingQuestions, Faq, OrderSteps, TermsLabel } from '@/features/wholesale';
import { ShopForm } from './shop-form/shop-form';
import styles from './wholesale-page.module.css';

export function WholesalePage() {
  return (
    <>
      <PageHead
        path={[{ label: 'خرید عمده', href: '/wholesale' }]}
        title="خرید عمده، مستقیم از تولیدکننده"
        lead="اگر بوتیک یا فروشگاه آنلاین پوشاک مردانه دارید، شرایط همکاری با دوپامین را اینجا ببینید. برای شروع لازم نیست در سایت ثبت‌نام کنید."
      >
        <div className={styles.actions}>
          <ButtonLink size="lg" href="#shop">
            معرفی فروشگاه
          </ButtonLink>
          <ButtonLink as={SiteLink} tone="outline" size="lg" href="/products">
            مشاهده‌ی محصولات
          </ButtonLink>
        </div>
      </PageHead>
      <OrderSteps className={styles.steps} />
      <TermsLabel />
      <section className={styles.shop} id="shop">
        <div className={styles.text}>
          <h2>فروشگاهتان را معرفی کنید</h2>
          <p>
            این مشخصات را بنویسید تا پیام همکاری آماده شود. اسم پاساژ را حتماً بنویسید، چون برای «حفظ
            بازار فروشگاه شما» لازم است. اگر فروش آنلاین دارید، نشانی صفحه‌تان را بنویسید.
          </p>
          <p className={styles.privacy}>
            چیزی در سایت ذخیره نمی‌شود. پیام در تلگرام خودتان باز می‌شود و تا ارسالش نکنید به دست ما
            نمی‌رسد.
          </p>
        </div>
        <ShopForm />
      </section>
      <Faq title="سؤال‌های خرید عمده" items={buyingQuestions} />
    </>
  );
}
