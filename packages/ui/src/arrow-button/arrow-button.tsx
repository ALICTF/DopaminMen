import type { ComponentProps } from 'react';
import { cx } from '../cx';
import styles from './arrow-button.module.css';

type Props = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  /** در چیدمان راست‌به‌چپ، «قبلی» رو به راست است. */
  direction: 'previous' | 'next';
  label: string;
};

export function ArrowButton({ direction, label, className, ...props }: Props) {
  return (
    <button type="button" aria-label={label} className={cx(styles.arrow, className)} {...props}>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <path d={direction === 'previous' ? 'm7 3 7 7-7 7' : 'm13 3-7 7 7 7'} />
      </svg>
    </button>
  );
}
