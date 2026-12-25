import { type RefObject, useEffect } from 'react';

/** حرکت‌های کوچک‌تر از این، لرزش انگشت حساب می‌شود */
const JITTER = 6;

/**
 * سربرگ با پایین رفتن کنار می‌رود و با بالا آمدن برمی‌گردد. حالت مستقیم روی عنصر
 * نوشته می‌شود تا اسکرول باعث رندر نشود.
 */
export function useHeaderScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const header = ref.current;
      const y = Math.max(0, window.scrollY);
      if (!header) return;
      if (Math.abs(y - last) < JITTER) return;
      header.toggleAttribute('data-away', y > last && y > header.offsetHeight * 2);
      last = y;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ref]);
}
