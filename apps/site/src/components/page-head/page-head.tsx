import type { ReactNode } from 'react';
import { cx } from '@dopamine/ui';
import { JsonLd } from '@/components/json-ld';
import { SiteLink } from '@/components/site-link';
import { site } from '@/config/site';
import styles from './page-head.module.css';

export type Crumb = { label: string; href: string };

/** مسیر صفحه، هم برای کاربر و هم به شکل داده برای گوگل */
export function Breadcrumb({ path }: { path: readonly Crumb[] }) {
  const all = [{ label: 'خانه', href: '/' }, ...path];
  return (
    <nav className={styles.crumbs} aria-label="مسیر صفحه">
      <ol>
        {all.map(({ label, href }, index) => (
          <li key={href}>
            {index < all.length - 1 ? (
              <SiteLink href={href}>{label}</SiteLink>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map(({ label, href }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: label,
            item: site.url + href,
          })),
        }}
      />
    </nav>
  );
}

type Props = {
  path: readonly Crumb[];
  title: string;
  lead: string;
  className?: string;
  children?: ReactNode;
};

/** بالای صفحه‌های داخلی */
export function PageHead({ path, title, lead, className, children }: Props) {
  return (
    <section className={cx(styles.head, className)}>
      <Breadcrumb path={path} />
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lead}>{lead}</p>
      {children}
    </section>
  );
}
