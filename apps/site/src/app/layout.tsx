import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { PageLoader } from '@/components/page-loader/page-loader';
import { SiteFooter } from '@/components/site-footer/site-footer';
import { SiteHeader } from '@/components/site-header/site-header';
import { site } from '@/config/site';
import { MyRailBar } from '@/features/my-rail';
import { ShopTools } from '@/features/shop-tools';
import { estedad } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.brandName}` },
  description: site.description,
  robots: { index: site.indexable, follow: site.indexable },
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: site.brandName,
    // فایل app/opengraph-image پیشوند GitHub Pages را دو بار می‌نوشت
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'پیراهن‌های دوپامین کنار نوشته‌ی «دوپامین، تولیدی پوشاک مردانه»',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#eae6de',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={estedad.variable} data-scroll-behavior="smooth">
      <body>
        <SiteHeader tools={<ShopTools />} />
        <main>{children}</main>
        <SiteFooter />
        <MyRailBar />
        <PageLoader />
      </body>
    </html>
  );
}
