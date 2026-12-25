import { cx } from '../cx';
import styles from './logo.module.css';

/** تا رسیدن فایل برداری اصلی، نشان از روی عکس‌های کانال بازکشی شده است. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx(styles.logo, className)}>
      <svg viewBox="0 0 130 168" aria-hidden="true">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M0 38 30 28V138L0 130ZM44 15 80 0 128 38V116L80 166 44 140ZM74 42V136L100 106V56Z"
        />
      </svg>
      DOPAMINE
    </span>
  );
}
