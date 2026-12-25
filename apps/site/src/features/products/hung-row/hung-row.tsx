import { cx } from '@dopamine/ui';
import { Garment as HungGarment, RailBar, RailPeg } from '@/components/garment';
import { SiteLink } from '@/components/site-link';
import { type Garment, garmentTitle, isTrouser } from '@/features/catalog';
import styles from './hung-row.module.css';

type Props = {
  items: ReadonlyArray<{ item: Garment; label?: string; href?: string }>;
  current?: Garment['id'];
  onPick?: (id: Garment['id']) => void;
};

/** لباس‌ها کنار هم روی یک میله؛ اگر جا نشوند، ردیف افقی اسکرول می‌شود. */
export function HungRow({ items, current, onPick }: Props) {
  return (
    <div className={styles.box}>
      <RailBar className={styles.bar} />
      <ul className={styles.row}>
        {items.map(({ item, href, label = garmentTitle(item) }) => {
          const content = (
            <>
              <span className={cx(styles.hung, isTrouser(item.kind) && styles.trouser)}>
                <RailPeg className={styles.peg} />
                <HungGarment image={item.id} sizes="(max-width: 820px) 44vw, 270px" />
              </span>
              <span className={styles.label}>{label}</span>
            </>
          );
          return (
            <li key={item.id}>
              {href ? (
                <SiteLink href={href}>{content}</SiteLink>
              ) : (
                <button
                  type="button"
                  aria-pressed={item.id === current}
                  onClick={() => onPick?.(item.id)}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
