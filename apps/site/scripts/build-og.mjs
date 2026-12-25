// عکس پیش‌نمایش لینک در تلگرام و شبکه‌ها. متن فارسی را خود مرورگر می‌چیند.
// اجرا: npm run og -w @dopamine/site
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = path.join(import.meta.dirname, '..');
const data = async (file, type) =>
  `data:${type};base64,${(await readFile(path.join(root, file))).toString('base64')}`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><html lang="fa" dir="rtl"><style>
@font-face{font-family:e;font-weight:400 900;src:url(${await data('src/assets/fonts/estedad-variable.woff2', 'font/woff2')})}
body{display:grid;grid-template-columns:1fr 470px;height:630px;margin:0;background:#dfe4e8}
div{align-self:center;padding:0 64px}
h1{margin:0;color:#1573cf;font:900 76px/1.4 e}
p{margin:18px 0 0;font:700 32px/1.7 e}
img{width:470px;height:630px;object-fit:cover}
</style><div><h1>دوپامین، تولیدی پوشاک مردانه</h1><p>فروش عمده به بوتیک‌های سراسر کشور</p></div>
<img src="${await data('assets/brand/shirt-stack.webp', 'image/webp')}"></html>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({
  path: path.join(root, 'public/og.jpg'),
  type: 'jpeg',
  quality: 84,
});
await browser.close();
