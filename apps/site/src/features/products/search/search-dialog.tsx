'use client';

import { toPersianDigits } from '@dopamine/shared';
import { Button } from '@dopamine/ui';
import { usePathname, useRouter } from 'next/navigation';
import { type SubmitEvent, useEffect, useRef, useState } from 'react';
import { Dialog } from '@/components/dialog/dialog';
import { Picture } from '@/components/picture';
import { SiteLink } from '@/components/site-link';
import { CODE_LABEL, codeOf, departmentHref, departments } from '@/features/catalog';
import { search } from './search';
import styles from './search-dialog.module.css';

/** جست‌وجوی نام، کد، رنگ و جنس محصول */
export function SearchDialog({ onClosed }: { onClosed: () => void }) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const path = usePathname();
  const opened = useRef(path);
  const hits = search(query);
  const typed = query.trim() !== '';

  const close = () => input.current?.closest('dialog')?.close();

  // پنجره تا رسیدن صفحه‌ی مقصد باز می‌ماند
  useEffect(() => {
    if (opened.current !== path) close();
  }, [path]);

  const go = (href: string) => {
    if (href.split('#')[0] === path) close();
  };
  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hits[0]) return;
    router.push(hits[0].href);
    go(hits[0].href);
  };
  const clear = () => {
    setQuery('');
    input.current?.focus();
  };

  return (
    <Dialog label="جست‌وجوی محصول" className={styles.dialog} onClosed={onClosed}>
      <form className={styles.form} role="search" method="dialog" onSubmit={submit}>
        <input
          ref={input}
          type="search"
          autoFocus
          enterKeyHint="search"
          autoComplete="off"
          aria-label="نام یا کد محصول"
          placeholder="نام یا کد محصول"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </form>
      <p className={styles.status} role="status">
        {typed && hits.length > 0 && `${toPersianDigits(hits.length)} محصول`}
        {typed && !hits.length && `محصولی با «${query.trim()}» پیدا نشد.`}
        {!typed && 'یا یکی از دسته‌ها را باز کنید:'}
      </p>
      {!typed && (
        <ul className={styles.groups}>
          {departments.map((item) => (
            <li key={item.slug}>
              <SiteLink href={departmentHref(item)} onClick={() => go(departmentHref(item))}>
                {item.name}
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
      {typed && !hits.length && (
        <Button tone="outline" className={styles.clear} onClick={clear}>
          پاک کردن جست‌وجو
        </Button>
      )}
      {hits.length > 0 && (
        <ul className={styles.hits}>
          {hits.map((hit) => (
            <li key={hit.slug}>
              <SiteLink href={hit.href} onClick={() => go(hit.href)}>
                <span className={styles.photo}>
                  <Picture src={hit.image} alt="" fill sizes="64px" />
                </span>
                <span>
                  <b>{hit.name}</b>
                  <span className={styles.note}>
                    {hit.note}، {CODE_LABEL} <bdi dir="ltr">{codeOf(hit.slug)}</bdi>
                  </span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}
