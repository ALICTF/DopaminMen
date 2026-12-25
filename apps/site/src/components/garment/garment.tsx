import { cx } from '@dopamine/ui';
import { Picture } from '@/components/picture';
import { type GarmentImage, fits } from './fits';
import styles from './garment.module.css';

type Props = {
  image: GarmentImage;
  /** پهنای نمایش، برای انتخاب فایل مناسب */
  sizes: string;
  eager?: boolean;
  className?: string;
};

/** لباس روی چوب‌لباسی. لبه‌ی بالای این عنصر، محل گیره‌ی میله است. */
export function Garment({ image, sizes, eager = false, className }: Props) {
  const fit = fits[image];
  const loading = eager ? 'eager' : 'lazy';
  return (
    <span className={cx(styles.garment, className)}>
      <span
        className={styles.body}
        style={{ marginTop: `${fit.drop}%`, transform: `translateX(${fit.shift}%)` }}
      >
        <Picture
          className={styles.cloth}
          src={`/images/garments/${image}`}
          width={fit.width}
          height={fit.height}
          sizes={sizes}
          loading={loading}
          alt=""
          data-cloth=""
        />
        <Picture
          className={cx(styles.hanger, fit.hanger === 'hanger-clip' && styles.clip)}
          style={{ left: `${fit.left}%`, top: `${fit.top}%`, width: `${fit.hangerWidth}%` }}
          src={`/images/hardware/${fit.hanger}`}
          width={640}
          height={fit.hanger === 'hanger-clip' ? 414 : 384}
          sizes={sizes}
          loading={loading}
          alt=""
        />
      </span>
    </span>
  );
}

/** لباس بدون چوب‌لباسی */
export function FlatGarment({ image, sizes, className }: Omit<Props, 'eager'>) {
  const { width, height } = fits[image];
  return (
    <Picture
      className={className}
      src={`/images/garments/${image}`}
      width={width}
      height={height}
      sizes={sizes}
      alt=""
      data-cloth=""
    />
  );
}
