'use client';

import Link from 'next/link';
import { type ComponentProps, useState } from 'react';
import { LoadingSignal } from './page-loader/loading-signal';

/**
 * پیوند داخلی. صفحه‌ی مقصد فقط با نزدیک شدن کاربر از پیش بار می‌شود، نه برای هر پیوندی
 * که در دید است؛ وگرنه فهرست لباس‌ها اینترنت گوشی را بی‌دلیل مصرف می‌کند.
 */
export function SiteLink({ children, ...props }: ComponentProps<typeof Link>) {
  const [near, setNear] = useState(false);
  const approach = () => setNear(true);
  return (
    <Link
      prefetch={near ? null : false}
      onPointerEnter={approach}
      onTouchStart={approach}
      onFocus={approach}
      {...props}
    >
      {children}
      <LoadingSignal />
    </Link>
  );
}
