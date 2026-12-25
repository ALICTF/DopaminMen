import { cx } from '@dopamine/ui';
import styles from './specs.module.css';

type Props = {
  items: ReadonlyArray<readonly [label: string, value: string | undefined]>;
  className?: string;
  live?: boolean;
};

export function Specs({ items, className, live = false }: Props) {
  return (
    <dl className={cx(styles.specs, className)} aria-live={live ? 'polite' : undefined}>
      {items.map(
        ([label, value]) =>
          value && (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
