'use client';

import { Button } from '@dopamine/ui';
import { useEffect } from 'react';
import { MessagePage } from '@/components/message-page/message-page';

type Props = { error: Error & { digest?: string }; reset: () => void };

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => console.error(error), [error]);
  return (
    <MessagePage
      title="صفحه درست باز نشد"
      text="یک بار دیگر امتحان کنید. لباس‌هایی که به رگالتان اضافه کرده‌اید، سر جایشان هستند."
      action={<Button onClick={reset}>تلاش دوباره</Button>}
    />
  );
}
