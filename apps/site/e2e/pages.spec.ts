import { expect, test } from './test';

const pages = [
  '/products',
  '/category/sweatshirts',
  '/category/shirts',
  '/category/jackets',
  '/product/polo-sweatshirt',
  '/product/corduroy-trousers',
  '/product/lamer-jacket',
  '/product/arash-shirt',
  '/wholesale',
  '/about',
  '/contact',
  '/privacy',
  '/favorites',
  '/category/trousers',
];

for (const path of pages) {
  test(`صفحه‌ی ${path} در همه‌ی اندازه‌ها سالم است`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      new RegExp(`${path}$`),
    );
    for (const width of [320, 360, 390, 768, 844, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const result = await page.evaluate(() => {
        // بخش رنگی فقط در قاب گرد؛ وگرنه با خط صاف از بخش بعدی جدا می‌شود
        const hard = (section: Element) => {
          const { backgroundColor, borderTopLeftRadius } = getComputedStyle(section);
          return backgroundColor !== 'rgba(0, 0, 0, 0)' && parseFloat(borderTopLeftRadius) < 16;
        };
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          broken: [...document.images].filter((image) => image.complete && !image.naturalWidth)
            .length,
          hard: [...document.querySelectorAll('main > section, footer')].filter(hard).length,
        };
      });
      expect(result, `عرض ${width}`).toEqual({ overflow: 0, broken: 0, hard: 0 });
    }
  });
}

test('همه‌ی نشانی‌های نقشه‌ی سایت و پیوندهای داخلی باز می‌شوند', async ({ page, request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]!).pathname);
  expect(paths.length).toBeGreaterThan(24);
  const found = new Set(paths);
  for (const path of ['/', '/products', '/product/polo-sweatshirt', '/product/arash-shirt']) {
    await page.goto(path);
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((all) => all.map((link) => new URL((link as HTMLAnchorElement).href).pathname));
    links.forEach((link) => found.add(link));
  }
  for (const path of found) expect((await request.get(path)).status(), path).toBe(200);
  expect((await request.get('/product/nothing')).status()).toBe(404);
});

test('فیلتر رنگ در نشانی می‌ماند و با بازگشت از دست نمی‌رود', async ({ page }) => {
  await page.goto('/products');
  const list = page.getByRole('region', { name: 'فهرست لباس‌ها' });
  await expect(list.getByRole('status')).toHaveText('۲۰ مدل');
  await list.getByRole('button', { name: 'سبز', exact: true }).click();
  await expect(page).toHaveURL(/color=green/);
  await expect(list.getByRole('listitem')).toHaveCount(2);
  // کارت از رنگ همان فیلتر شروع می‌کند
  await expect(list.getByText('سبز ماچا، سه‌نخ ماکان')).toBeVisible();

  await list.getByRole('link', { name: 'دورس پلوشرت' }).click();
  await expect(page).toHaveURL(/\/product\/polo-sweatshirt#polo-matcha$/);
  await expect(page.getByRole('img', { name: 'دورس پلوشرت، سبز ماچا' })).toBeVisible();
  await page.goBack();
  await expect(list.getByRole('listitem')).toHaveCount(2);
  await list.getByRole('button', { name: 'همه‌ی رنگ‌ها' }).click();
  await expect(list.getByRole('status')).toHaveText('۲۰ مدل');
});

test('رنگ کارت عوض می‌شود و همان رنگ روی رگال من می‌رود', async ({ page }) => {
  await page.goto('/category/hoodies');
  const card = page.getByRole('listitem').filter({ hasText: 'هودی دوپامین' });
  await card.getByRole('button', { name: 'قهوه‌ای' }).click();
  await card.getByRole('button', { name: 'افزودن هودی دوپامین، قهوه‌ای به رگال من' }).click();
  await expect(page.locator('[data-rail-item="hoodie-brown"]')).toBeVisible();
  // رگال من با رفتن به صفحه‌ی دیگر می‌ماند
  await card.getByRole('link', { name: 'هودی دوپامین' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('هودی دوپامین');
  await expect(
    page.locator('main').getByRole('button', { name: 'برداشتن از رگال من' }),
  ).toBeVisible();
});

test('صفحه‌ی لباس با انتخاب رنگ، نشانی و پیام استعلام را عوض می‌کند', async ({ page }) => {
  await page.goto('/product/half-zip-sweatshirt');
  await page
    .getByRole('group', { name: 'انتخاب رنگ' })
    .getByRole('button', { name: 'مشکی' })
    .click();
  await expect(page).toHaveURL(/#half-zip-black$/);
  await expect(page.getByRole('link', { name: 'استعلام قیمت همین رنگ' })).toHaveAttribute(
    'href',
    new RegExp(encodeURIComponent('دورس نیم‌زیپ، مشکی')),
  );
  const types = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((all) => all.map((script) => JSON.parse(script.textContent!)['@type']));
  expect(types.sort()).toEqual(['BreadcrumbList', 'Product']);
});

test('فرم معرفی مغازه، پیام تلگرام می‌سازد', async ({ page }) => {
  await page.goto('/wholesale');
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.opened = String(url);
      return null;
    };
  });
  const send = page.getByRole('button', { name: 'ساختن پیام و باز کردن تلگرام' });
  await send.click();
  await expect(page.locator('body')).not.toHaveAttribute('data-opened', /.*/);

  await page.getByLabel('نام و نام خانوادگی').fill('نام آزمایشی');
  await page.getByLabel('نام فروشگاه').fill('فروشگاه آزمایشی');
  await page.getByLabel('شهر').fill('یزد');
  await page.getByLabel('پاساژ، خیابان یا صفحه‌ی آنلاین').fill('پاساژ آزمایشی');
  await page.getByLabel('شلوار').check();
  await send.click();
  const opened = (await page.locator('body').getAttribute('data-opened'))!;
  const text = new URL(opened).searchParams.get('text')!;
  expect(text).toContain('پاساژ، خیابان یا صفحه‌ی آنلاین: پاساژ آزمایشی');
  expect(text).toContain('محصولات موردنیاز: شلوار');
});

test('منو صفحه‌ی جاری را نشان می‌دهد', async ({ page, isMobile }) => {
  test.skip(isMobile, 'منوی بالای صفحه فقط در نمایشگر بزرگ است');
  await page.goto('/product/lamer-jacket');
  const current = page.getByRole('navigation', { name: 'منوی اصلی' }).locator('[aria-current]');
  await expect(current).toHaveText('محصولات');
  await page
    .getByRole('navigation', { name: 'منوی اصلی' })
    .getByRole('link', { name: 'تماس' })
    .click();
  await expect(current).toHaveText('تماس');
});

test('نشانگر بارگذاری فقط وقتی صفحه دیر می‌رسد دیده می‌شود', async ({ page }) => {
  await page.goto('/about');
  const loader = page
    .locator('body > div[aria-hidden=true]')
    .filter({ has: page.locator('circle') });
  await expect(loader).toBeHidden();

  // صفحه‌ی مقصد نگه داشته می‌شود تا اینترنت کند شبیه‌سازی شود
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\/wholesale\?/, async (route) => {
    await held;
    await route.continue();
  });
  await page.locator('main').getByRole('link', { name: 'شرایط خرید عمده' }).click();
  await expect(loader).toBeVisible();
  await expect(loader).toHaveCSS('opacity', '1');
  await expect(page).toHaveURL(/\/about$/);

  release();
  await expect(page).toHaveURL(/\/wholesale$/);
  await expect(loader).toBeHidden();
  await expect(page.locator('html')).not.toHaveAttribute('data-loading', /.*/);
});
