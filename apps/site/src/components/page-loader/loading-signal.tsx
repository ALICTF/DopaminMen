import { useLinkStatus } from 'next/link';
import { useEffect } from 'react';

let waiting = 0;

const update = (by: number) => {
  waiting += by;
  document.documentElement.toggleAttribute('data-loading', waiting > 0);
};

/** درون هر پیوند داخلی می‌نشیند و تا رسیدن صفحه‌ی مقصد، نشانگر را روشن نگه می‌دارد. */
export function LoadingSignal() {
  const { pending } = useLinkStatus();
  useEffect(() => {
    if (!pending) return;
    update(1);
    return () => update(-1);
  }, [pending]);
  return null;
}
