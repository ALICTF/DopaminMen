import styles from './page-loader.module.css';

/**
 * نشانگر رفتن به صفحه‌ی بعد. همیشه در صفحه هست ولی پنهان؛ `LoadingSignal` با یک نشانه
 * روی html آن را روشن می‌کند. ظاهر و حرکتش فقط CSS است.
 */
export function PageLoader() {
  return (
    <div className={styles.loader} aria-hidden="true">
      <svg viewBox="0 0 120 120" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="54" className={styles.track} />
        <circle cx="60" cy="60" r="54" pathLength="100" className={styles.arc} />
        <path
          className={styles.hanger}
          d="M53 39a7 7 0 1 1 9 7c-2 1-2 2-2 5M60 51 31 71c-4 3-2 8 3 8h52c5 0 7-5 3-8z"
        />
      </svg>
    </div>
  );
}
