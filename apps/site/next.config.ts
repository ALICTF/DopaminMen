import path from 'node:path';
import type { NextConfig } from 'next';

// صفحه‌ها از پیش ساخته می‌شوند و nonce نمی‌گیرند؛ برای همین کد داخل صفحه مجاز می‌ماند.
// سرویس آمار یا گفتگو باید به همین فهرست اضافه شود
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const headers: NextConfig['headers'] = async () => [
  { source: '/:path*', headers: securityHeaders },
  {
    source: '/images/:path*',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' },
    ],
  },
];

// نسخه‌ی ثابت GitHub Pages زیر /نام-مخزن باز می‌شود. آنجا سرور و هدر دلخواه نیست
const pagesPath = process.env.NEXT_PUBLIC_BASE_PATH;

const config: NextConfig = {
  ...(pagesPath
    ? { output: 'export' as const, basePath: pagesPath, trailingSlash: true }
    : { headers }),
  outputFileTracingRoot: path.join(import.meta.dirname, '../..'),
  turbopack: { root: path.join(import.meta.dirname, '../..') },
  transpilePackages: ['@dopamine/ui', '@dopamine/shared'],
  poweredByHeader: false,
  reactStrictMode: true,
  // استایل داخل HTML می‌آید تا نمایش اول منتظر فایل جدا نماند. پس درخواست جدا هزینه‌ای
  // ندارد و با requestCost صفر، هر صفحه فقط استایل خودش را می‌گیرد
  experimental: { inlineCss: true, cssChunking: { type: 'graph', requestCost: 0 } },
};

export default config;
