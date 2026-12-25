'use client';

import { ButtonLink, Logo } from '@dopamine/ui';
import { usePathname } from 'next/navigation';
import { type ReactNode, useRef } from 'react';
import { SiteLink } from '@/components/site-link';
import { mainNav } from '@/config/site';
import { MobileMenu } from './mobile-menu';
import styles from './site-header.module.css';
import { useHeaderScroll } from './use-header-scroll';

/** `tools` ابزارهای خرید است؛ از بیرون می‌آید تا سربرگ به features وابسته نشود */
export function SiteHeader({ tools }: { tools: ReactNode }) {
  const header = useRef<HTMLElement>(null);
  // نسخه‌ی GitHub Pages نشانی را با / پایانی می‌دهد
  const path = usePathname().replace(/\/$/, '');
  // صفحه‌ی هر لباس و هر دسته زیر «محصولات» است
  const current =
    mainNav.find(({ href }) => href === path)?.href ??
    (/^\/(product|category)\//.test(path) ? '/products' : undefined);
  useHeaderScroll(header);

  return (
    <header ref={header} className={styles.header}>
      <div className={styles.capsule}>
        <SiteLink href="/" className={styles.home} aria-label="دوپامین، صفحه‌ی اصلی">
          <Logo />
        </SiteLink>
        <nav className={styles.nav} aria-label="منوی اصلی">
          {mainNav.map(({ label, href }) => (
            <SiteLink key={href} href={href} aria-current={href === current ? 'page' : undefined}>
              {label}
            </SiteLink>
          ))}
        </nav>
        <div className={styles.actions}>
          {tools}
          <ButtonLink as={SiteLink} tone="blue" className={styles.join} href="/wholesale#shop">
            درخواست همکاری
          </ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
