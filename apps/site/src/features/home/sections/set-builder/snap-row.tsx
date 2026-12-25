import { cx } from '@dopamine/ui';
import {
  Children,
  type CSSProperties,
  type ReactNode,
  type Ref,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from 'react';
import { useDragScroll } from '@/lib/hooks/use-drag-scroll';
import { scrollToCenter } from '@/lib/scroll-to-center';
import styles from './snap-row.module.css';

export type SnapRowHandle = {
  step: (by: number) => void;
  item: (index: number) => Element | undefined;
};

type Props = {
  ref: Ref<SnapRowHandle>;
  label: string;
  active: number;
  onActiveChange: (index: number) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/** ردیف افقی که همیشه یکی از لباس‌ها وسطش می‌ایستد. */
export function SnapRow({ ref, label, active, onActiveChange, children, className, style }: Props) {
  const row = useRef<HTMLUListElement>(null);
  const initial = useRef(active);
  // مقصد کلیک‌های پشت‌سرهم، پیش از رسیدن اسکرول قبلی
  const target = useRef<number>(undefined);

  const go = (index: number, instant?: boolean) => {
    const item = row.current?.children[index];
    if (row.current && item) scrollToCenter(row.current, item, instant);
  };

  useImperativeHandle(ref, () => ({
    step(by) {
      const count = Children.count(children);
      target.current = ((target.current ?? active) + by + count) % count;
      go(target.current);
    },
    item: (index) => row.current?.children[index],
  }));

  useDragScroll(row, () => go(active));

  useLayoutEffect(() => go(initial.current, true), []);

  useEffect(() => {
    const element = row.current;
    if (!element) return;
    let frame = 0;
    let idle: ReturnType<typeof setTimeout>;

    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      const distances = [...element.children].map((item) => {
        const { left, width } = item.getBoundingClientRect();
        return Math.abs(left + width / 2 - middle);
      });
      onActiveChange(distances.indexOf(Math.min(...distances)));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
      clearTimeout(idle);
      idle = setTimeout(() => {
        target.current = undefined;
      }, 120);
    };
    element.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      element.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(idle);
    };
  }, [onActiveChange]);

  return (
    <ul ref={row} className={cx(styles.row, className)} style={style} aria-label={label}>
      {Children.map(children, (child, index) => (
        <li className={cx(styles.slide, index === active && styles.active)}>{child}</li>
      ))}
    </ul>
  );
}
