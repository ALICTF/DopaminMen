import { cx } from '@dopamine/ui';
import type { Garment } from '../../types';
import styles from './color-choice.module.css';

type Props = {
  /** نام مدل، تا گروه‌های رنگ یک صفحه از هم جدا شوند */
  name: string;
  options: readonly Pick<Garment, 'id' | 'color' | 'swatch'>[];
  current: Garment['id'];
  onSelect: (id: Garment['id']) => void;
  className?: string;
};

/** دایره‌های رنگ؛ رنگ هر دایره از پارچه‌ی همان لباس برداشته شده است. */
export function ColorChoice({ name, options, current, onSelect, className }: Props) {
  return (
    <div className={cx(styles.colors, className)} role="group" aria-label={`انتخاب رنگ ${name}`}>
      {options.map(({ id, color, swatch }) => (
        <button
          key={id}
          type="button"
          title={color}
          aria-label={color}
          aria-pressed={id === current}
          style={{ color: swatch }}
          onClick={() => onSelect(id)}
        />
      ))}
    </div>
  );
}
