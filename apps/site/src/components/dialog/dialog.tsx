'use client';

import { cx } from '@dopamine/ui';
import { type ReactNode, useEffect, useRef } from 'react';
import styles from './dialog.module.css';

type Props = {
  label: string;
  className?: string;
  /** بعد از بسته شدن؛ مصرف‌کننده پنجره را از صفحه برمی‌دارد */
  onClosed: () => void;
  children: ReactNode;
};

/** پنجره‌ی بومی مرورگر: Escape، حبس فوکوس و برگشت فوکوس را خودش دارد. */
export function Dialog({ label, className, onClosed, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={cx(styles.dialog, className)}
      aria-label={label}
      // حرکت بسته شدن تمام شود، بعد
      onClose={() => setTimeout(onClosed, 170)}
      // کلیک بیرون از پنجره روی خود dialog می‌نشیند
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className={styles.body}>
        {children}
        <button
          type="button"
          className={styles.close}
          aria-label="بستن"
          onClick={() => dialog.current?.close()}
        >
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
