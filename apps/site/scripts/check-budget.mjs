// بار اول صفحه را روی خروجی نهایی می‌سنجد و اگر از سقف بگذرد، با خطا تمام می‌شود.
// پیش از اجرا: npm run build
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const root = path.join(import.meta.dirname, '..');
const port = 3199;
const origin = `http://localhost:${port}`;
const pages = ['/', '/products', '/product/polo-sweatshirt', '/product/arash-shirt', '/wholesale'];
const KB = 1024;
// حدود ۱۳۰ کیلوبایت از script سهم خود Next و React است؛ بقیه کد ماست
// استایل داخل HTML است و Next آن را سه بار می‌فرستد (حدود ۳۰ کیلوبایت با gzip)؛ جدا کردنش
// حجم را کم می‌کند، ولی نمایش اول را روی گوشی کند حدود ۲۵۰ میلی‌ثانیه عقب می‌اندازد
// سرورهایی که brotli می‌فرستند تکرارها را حذف می‌کنند و صفحه‌ی اول حدود ۲۶ کیلوبایت می‌شود
const limits = { html: 52 * KB, script: 160 * KB, font: 70 * KB, image: 100 * KB };

const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
const server = spawn(process.execPath, [next, 'start', '-p', String(port)], { cwd: root });

async function ready() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      return await fetch(origin);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error('سرور بالا نیامد.');
}

const bytes = async (url) => Buffer.from(await (await fetch(new URL(url, origin))).arrayBuffer());
const sum = (list) => list.reduce((total, value) => total + value, 0);
const matches = (html, pattern) => [...new Set([...html.matchAll(pattern)].map((m) => m[1]))];

let failed = false;
try {
  await ready();
  for (const page of pages) {
    const html = (await bytes(page)).toString();
    const scripts = matches(
      html.replace(/<script[^>]*nomodule[^>]*>/gi, ''),
      /<script[^>]+src="([^"]+)"/g,
    );
    const fonts = matches(html, /href="([^"]+\.woff2)"/g);
    const firstViewImages = matches(html, /<img[^>]*loading="eager"[^>]*src="([^"]+)"/g);
    const result = {
      html: gzipSync(html).length,
      script: sum(await Promise.all(scripts.map(async (url) => gzipSync(await bytes(url)).length))),
      font: sum(await Promise.all(fonts.map(async (url) => (await bytes(url)).length))),
      // بزرگ‌ترین عکس نمای اول، در بزرگ‌ترین اندازه
      image: Math.max(
        0,
        ...(await Promise.all(firstViewImages.map(async (url) => (await bytes(url)).length))),
      ),
    };
    console.log(page);
    for (const [kind, size] of Object.entries(result)) {
      const over = size > limits[kind];
      failed ||= over;
      const line = `${(size / KB).toFixed(1)} / ${limits[kind] / KB} KB`;
      console.log(`  ${over ? '✗' : '✓'} ${kind.padEnd(7)} ${line}`);
    }
  }
} finally {
  server.kill();
}
process.exitCode = failed ? 1 : 0;
