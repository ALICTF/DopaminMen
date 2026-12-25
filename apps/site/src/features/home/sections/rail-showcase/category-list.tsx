import { categories } from '@/features/catalog';
import { scrollToCenter } from '@/lib/scroll-to-center';
import styles from './category-list.module.css';

type Props = { current: string | null; onSelect: (slug: string | null) => void };

const options = [{ slug: null, name: 'همه' }, ...categories];

export function CategoryList({ current, onSelect }: Props) {
  return (
    <ul className={styles.list} aria-label="دسته‌بندی رگال">
      {options.map(({ slug, name }) => (
        <li key={name}>
          <button
            type="button"
            aria-pressed={slug === current}
            onClick={(event) => {
              const list = event.currentTarget.closest('ul');
              if (list) scrollToCenter(list, event.currentTarget);
              onSelect(slug);
            }}
          >
            {name}
          </button>
        </li>
      ))}
    </ul>
  );
}
