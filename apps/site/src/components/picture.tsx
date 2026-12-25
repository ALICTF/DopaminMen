import type { ComponentProps, CSSProperties } from 'react';
import { basePath } from '@/config/site';
import { imageFile, imageSet } from '@/lib/image/loader';

type Props = Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'alt' | 'sizes'> & {
  /** نشانی بدون اندازه و پسوند */
  src: string;
  alt: string;
  /** پهنای نمایش، برای انتخاب فایل مناسب */
  sizes: string;
  /** همه‌ی جای والد را پر می‌کند؛ والد باید position داشته باشد */
  fill?: boolean;
};

const FILL: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

/**
 * عکس با اندازه‌های از پیش ساخته‌شده. جای next/image را گرفته است، چون آن حدود
 * ۵ کیلوبایت جاوااسکریپت برای کاری می‌آورد که مرورگر خودش انجام می‌دهد.
 */
export function Picture({ src, alt, sizes, fill, style, loading = 'lazy', ...props }: Props) {
  return (
    // loading و sizes باید پیش از src بیایند تا سافاری زودتر از موقع دانلود نکند
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading={loading}
      decoding="async"
      {...props}
      style={fill ? { ...FILL, ...style } : style}
      sizes={sizes}
      srcSet={imageSet(basePath + src)}
      src={imageFile(basePath + src)}
    />
  );
}
