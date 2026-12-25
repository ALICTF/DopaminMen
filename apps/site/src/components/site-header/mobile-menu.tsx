import { ButtonLink, Logo } from '@dopamine/ui';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { SiteLink } from '@/components/site-link';
import { contact, mainNav } from '@/config/site';
import styles from './mobile-menu.module.css';

/** منوی تمام‌صفحه‌ی گوشی؛ باز و بسته شدن و کلید Esc با popover خود مرورگر است. */
export function MobileMenu() {
  const menu = useRef<HTMLElement>(null);
  const path = usePathname();

  // با دکمه‌ی بازگشت هم بسته شود
  useEffect(() => menu.current?.hidePopover(), [path]);

  // صفحه‌ی زیر منو فوکوس نمی‌گیرد. دکمه‌ی باز کردن بیرون می‌ماند تا فوکوس به آن برگردد
  const cover = (open: boolean) => {
    document
      .querySelectorAll<HTMLElement>('main, footer, [data-my-rail], header a')
      .forEach((item) => {
        if (!menu.current?.contains(item)) item.inert = open;
      });
  };

  return (
    <>
      <button
        type="button"
        className={styles.open}
        popoverTarget="site-menu"
        aria-label="باز کردن منو"
      >
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M2 8h20M8 16h14" />
        </svg>
      </button>
      <nav
        ref={menu}
        id="site-menu"
        popover="auto"
        className={styles.menu}
        aria-label="منوی گوشی"
        onBeforeToggle={(event) => cover(event.newState === 'open')}
      >
        <div className={styles.top}>
          <Logo />
          <button
            type="button"
            className={styles.close}
            popoverTarget="site-menu"
            popoverTargetAction="hide"
            aria-label="بستن منو"
          >
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="m4 4 16 16m0-16L4 20" />
            </svg>
          </button>
        </div>
        <ul className={styles.links}>
          {[...mainNav, { label: 'علاقه‌مندی‌ها', href: '/favorites' }].map(({ label, href }) => (
            <li key={href}>
              <SiteLink href={href} onClick={() => menu.current?.hidePopover()}>
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
        <div className={styles.contact}>
          <ButtonLink
            as={SiteLink}
            tone="blue"
            size="lg"
            href="/wholesale#shop"
            onClick={() => menu.current?.hidePopover()}
          >
            درخواست همکاری
          </ButtonLink>
          <ButtonLink tone="outline" size="lg" href={contact.phone.href}>
            <bdi dir="ltr">{contact.phone.display}</bdi>
          </ButtonLink>
        </div>
      </nav>
    </>
  );
}
