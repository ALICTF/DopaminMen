import type { ReactNode } from 'react';
import { EmptyHanger, RailBar } from '@/components/garment';
import styles from './message-page.module.css';

type Props = { title: string; text: string; action: ReactNode };

/** صفحه‌ی خالی، خطا یا پیدا نشدن */
export function MessagePage({ title, text, action }: Props) {
  return (
    <section className={styles.page}>
      <RailBar className={styles.bar} />
      <EmptyHanger className={styles.hanger} />
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>{text}</p>
      {action}
    </section>
  );
}
