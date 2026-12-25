'use client';

import { cx } from '@dopamine/ui';
import { type ReactNode, useEffect, useRef } from 'react';
import { loadMotion } from '@/lib/motion';
import styles from './swing.module.css';

type Props = { children: ReactNode; className?: string };

/** وقتی وارد دید می‌شود، یک بار از نقطه‌ی آویز تاب می‌خورد. */
export function Swing({ children, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let alive = true;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const motion = await loadMotion();
        if (!motion || !alive) return;
        motion.animate(element, {
          rotate: [
            { to: 2.6, duration: 700, ease: 'inOut(2)' },
            { to: 0, ease: motion.spring({ stiffness: 18, damping: 2.4 }) },
          ],
        });
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);

  return (
    <span ref={ref} className={cx(styles.swing, className)}>
      {children}
    </span>
  );
}
