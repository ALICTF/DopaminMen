'use client';

import { Button } from '@dopamine/ui';
import type { SubmitEvent } from 'react';

import { contact } from '@/config/site';
import { categories } from '@/features/catalog';
import { salesMessage } from '@/lib/telegram';
import styles from './shop-form.module.css';

const fields = [
  { name: 'owner', label: 'نام و نام خانوادگی', autoComplete: 'name' },
  { name: 'shop', label: 'نام فروشگاه', autoComplete: 'organization' },
  { name: 'city', label: 'شهر', autoComplete: 'address-level2' },
  { name: 'mall', label: 'پاساژ، خیابان یا صفحه‌ی آنلاین', autoComplete: 'off' },
] as const;

const products = categories.flatMap(({ name }) => name.split(' و '));

/** فرم، پیام تلگرام می‌سازد؛ تا آماده شدن بک‌اند چیزی به سرور نمی‌فرستد. */
export function ShopForm() {
  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const wanted = data.getAll('wanted');
    const lines = [
      'سلام، برای همکاری و خرید عمده پیام می‌دهم.',
      ...fields.map(({ name, label }) => `${label}: ${String(data.get(name)).trim()}`),
      ...(wanted.length ? [`محصولات موردنیاز: ${wanted.join('، ')}`] : []),
    ];
    window.open(salesMessage(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    // method="dialog" پیش از آماده شدن صفحه هیچ کاری نمی‌کند؛ وگرنه مرورگر نام و شهر
    // مشتری را در نشانی صفحه می‌گذارد و به سرور می‌فرستد
    <form method="dialog" className={styles.form} onSubmit={submit}>
      {fields.map(({ name, label, autoComplete }) => (
        <label key={name}>
          {label}
          <input name={name} autoComplete={autoComplete} required maxLength={80} pattern=".*\S.*" />
        </label>
      ))}
      <fieldset>
        <legend>بیشتر به کدام محصول نیاز دارید؟ (اختیاری)</legend>
        {products.map((name) => (
          <label key={name}>
            <input type="checkbox" name="wanted" value={name} />
            {name}
          </label>
        ))}
      </fieldset>
      <Button type="submit" tone="blue" size="lg" className={styles.submit}>
        ساختن پیام و باز کردن تلگرام
      </Button>
      <noscript>
        <a href={contact.salesTelegram}>ارسال پیام مستقیم به واحد فروش در تلگرام</a>
      </noscript>
    </form>
  );
}
