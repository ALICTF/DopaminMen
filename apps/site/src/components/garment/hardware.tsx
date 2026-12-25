import { cx } from '@dopamine/ui';
import { Picture } from '@/components/picture';
import { Swing } from '@/components/swing/swing';
import styles from './hardware.module.css';

/** میله‌ی فلزی تمام‌عرض. جای عمودی را مصرف‌کننده تعیین می‌کند. */
export function RailBar({ onBlue = false, className }: { onBlue?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cx(styles.rail, onBlue && styles.onBlue, className)} />
  );
}

/** گیره‌ی بیرون‌زده از میله که قلاب رویش می‌نشیند. */
export function RailPeg({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cx(styles.peg, className)} />;
}

export function EmptyHanger({ className }: { className?: string }) {
  return (
    <span className={cx(styles.empty, className)}>
      <RailPeg className={styles.emptyPeg} />
      <Swing>
        <Picture
          className={styles.wood}
          src="/images/hardware/hanger-wood"
          width={640}
          height={384}
          sizes="210px"
          alt=""
        />
      </Swing>
    </span>
  );
}
