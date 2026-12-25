import { ButtonLink } from '@dopamine/ui';
import { Garment, RailBar, RailPeg } from '@/components/garment';
import { PageHead } from '@/components/page-head/page-head';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import { site } from '@/config/site';
import { departmentHref, departments, isTrouser } from '@/features/catalog';
import styles from './about-page.module.css';

const facts = [
  {
    title: 'تولید مستقیم و بدون واسطه',
    text: 'لباس را از خود تولیدکننده می‌خرید. اطلاعات پارچه، سایز و موجودی هر مدل را هم از همان‌جا می‌گیرید.',
  },
  {
    title: 'مدل‌های امتحان‌پس‌داده',
    text: 'کنار مدل‌های جدید، مدل‌هایی را داریم که در بازار فروش واقعی داشته‌اند. پرفروش‌ها را هم دوباره شارژ می‌کنیم.',
  },
  {
    title: 'حفظ بازار فروشگاه شما',
    text: 'طبق سیاست همکاری دوپامین، به فروشگاه رقیب در همان پاساژ جنس نمی‌دهیم.',
  },
];

export function AboutPage() {
  return (
    <>
      <div className={styles.top}>
        <PageHead
          className={styles.head}
          path={[{ label: 'درباره‌ی ما', href: '/about' }]}
          title="دوپامین، تولیدی پوشاک مردانه در مشهد"
          lead="دوپامین تولیدکننده و تأمین‌کننده‌ی پوشاک کژوال مردانه است و با بوتیک‌ها و آنلاین‌شاپ‌های سراسر کشور همکاری عمده دارد. فروش تکی نداریم."
        >
          <p className={styles.slogan}>شعار ما: «{site.slogan}»</p>
          <div className={styles.actions}>
            <ButtonLink as={SiteLink} size="lg" href="/products">
              مشاهده‌ی محصولات
            </ButtonLink>
            <ButtonLink as={SiteLink} tone="outline" size="lg" href="/wholesale">
              شرایط خرید عمده
            </ButtonLink>
          </div>
        </PageHead>
        <div className={styles.photo}>
          <Picture
            src="/images/brand/navy-trouser"
            alt="مردی با شلوار سورمه‌ای و تی‌شرت سفید کنار دیواری با نوشته‌ی DOPAMINE"
            fill
            sizes="(max-width: 820px) 92vw, 520px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      <section className={styles.products}>
        <h2 className={styles.title}>در کالکشن دوپامین چه داریم؟</h2>
        <div className={styles.rail}>
          <RailBar className={styles.bar} />
          <ul>
            {departments.map((department) => {
              const garment = department.garments[0]!;
              return (
                <li key={department.slug}>
                  <SiteLink href={departmentHref(department)}>
                    <span
                      className={styles.hung}
                      data-trouser={isTrouser(garment.kind) || undefined}
                    >
                      <RailPeg className={styles.peg} />
                      <Garment image={garment.id} sizes="(max-width: 820px) 44vw, 300px" />
                    </span>
                    <strong>{department.name}</strong>
                  </SiteLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.work}>
        <div className={styles.stack}>
          <Picture
            src="/images/brand/shirt-stack"
            alt="پیراهن‌های تاشده‌ی مردانه با برچسب دوپامین روی یقه"
            fill
            sizes="(max-width: 820px) 92vw, 520px"
          />
        </div>
        <div>
          <h2 className={styles.title}>چرا بوتیک‌داران دوپامین را انتخاب می‌کنند؟</h2>
          <ul className={styles.facts}>
            {facts.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
