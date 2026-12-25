import { expect, test } from './test';

const ROUTES = [
  '/',
  '/products',
  '/product/polo-sweatshirt',
  '/product/arash-shirt',
  '/product/lamer-jacket',
  '/wholesale',
  '/about',
  '/contact',
];

// اندازه‌ی صفحه همین‌جا تعیین می‌شود؛ شبیه‌ساز گوشی همه‌ی پرش‌ها را «بعد از لمس» می‌شمارد
test.describe('فونت دیررس', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: false, hasTouch: false });
  for (const route of ROUTES) {
    test(`متن ${route} را نمی‌پراند`, async ({ page }) => {
      await page.route('**/*.woff2', async (request) => {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await request.continue();
      });
      await page.addInitScript(() => {
        const shifts: number[] = [];
        Object.assign(window, { shifts });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            shifts.push((entry as PerformanceEntry & { value: number }).value);
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(route);
      await page.waitForFunction(() =>
        [...document.fonts].some(
          ({ family, status }) => /^"?estedad"?$/i.test(family) && status === 'loaded',
        ),
      );
      await page.waitForTimeout(300);
      const total = await page.evaluate(() =>
        (window as unknown as { shifts: number[] }).shifts.reduce((sum, value) => sum + value, 0),
      );
      // شکستن یک سطر از جای دیگر تا ۰٫۰۴ طبیعی است؛ با جایگزین خودکار Next به ۰٫۰۷ می‌رسید
      expect(total).toBeLessThan(0.05);
    });
  }
});

test('با حافظه‌ی بسته‌ی مرورگر هم رگال من کار می‌کند', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/product/polo-sweatshirt');
  await page.locator('main').getByRole('button', { name: 'افزودن به رگال من' }).first().click();
  await expect(page.locator('[data-rail-item]')).toHaveCount(1);
});

test.describe('بدون جاوااسکریپت', () => {
  test.use({ javaScriptEnabled: false });
  test('فرم مشخصات مشتری را در نشانی نمی‌گذارد', async ({ page }) => {
    await page.goto('/wholesale');
    const form = page.locator('main form');
    for (const input of await form.locator('input[type=text], input:not([type])').all()) {
      await input.fill('آزمایش');
    }
    await form.locator('button[type=submit]').click();
    await page.waitForTimeout(300);
    expect(new URL(page.url()).search).toBe('');
    await expect(form.getByRole('link', { name: /تلگرام/ })).toBeVisible();
  });
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`فوکوس بعد از برداشتن لباس گم نمی‌شود (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    await page.locator('#sets').getByRole('button', { name: 'افزودن به رگال من' }).click();
    const thumbs = page.locator('[data-rail-item]');
    await expect(thumbs).toHaveCount(2);
    await expect(thumbs.first()).toHaveCSS('opacity', '1');
    await thumbs.first().focus();
    await page.keyboard.press('Enter');
    await expect(thumbs).toHaveCount(1);
    await expect(thumbs.first()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(thumbs).toHaveCount(0);
    await expect(page.locator('[data-my-rail]')).toBeFocused();
  });
}

test('لباسی که در راه رگال برداشته شود، تصویر سرگردان نمی‌گذارد', async ({ page }) => {
  await page.goto('/');
  await page.locator('#garments').getByRole('button', { name: 'افزودن به رگال من' }).click();
  await expect(page.locator('body > span')).toHaveCount(1);
  await page.waitForTimeout(250);
  const left = await page.evaluate(async () => {
    document.querySelector<HTMLElement>('[data-rail-item]')!.click();
    await new Promise((resolve) => setTimeout(resolve, 350));
    return document.querySelectorAll('body > span').length;
  });
  expect(left).toBe(0);
  await expect(page.locator('[data-rail-item]')).toHaveCount(0);
});

test('منوی باز، صفحه‌ی زیرش را از دسترس صفحه‌کلید بیرون می‌برد', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'منوی گوشی فقط در صفحه‌ی باریک است');
  await page.goto('/products');
  const open = page.getByRole('button', { name: 'باز کردن منو' });
  const menu = page.locator('#site-menu');
  await open.click();
  await expect(menu).toBeVisible();
  for (let step = 0; step < 15; step++) {
    await page.keyboard.press('Tab');
    const covered = await page.evaluate(() =>
      Boolean(document.activeElement?.closest('main, footer, [data-my-rail]')),
    );
    expect(covered).toBe(false);
  }
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
  await expect(page.locator('[inert]:is(main, footer, [data-my-rail], header a)')).toHaveCount(0);

  await open.click();
  await menu.getByRole('link', { name: 'شرایط همکاری' }).click();
  await expect(page).toHaveURL(/\/wholesale$/);
  await expect(menu).toBeHidden();
  await open.click();
  await page.goBack();
  await expect(page).toHaveURL(/\/products$/);
  await expect(menu).toBeHidden();
  await expect(page.locator('[inert]:is(main, footer, [data-my-rail], header a)')).toHaveCount(0);
});

for (const route of ['/', '/products', '/product/polo-sweatshirt']) {
  test(`گروه‌ها و دکمه‌های ${route} نام تکراری ندارند`, async ({ page }) => {
    await page.goto(route);
    const repeated = await page.evaluate(() => {
      const names = [...document.querySelectorAll('main [role=group], main button')]
        .filter((element) => !element.closest('[inert]'))
        .map((element) => {
          const own = element.getAttribute('aria-label') ?? element.textContent?.trim();
          const group = element.parentElement?.closest('[role=group], section');
          const scope = group?.getAttribute('aria-label') ?? group?.id ?? '';
          return `${element.tagName} ${scope} > ${own}`;
        });
      return names.filter((name, index) => names.indexOf(name) !== index);
    });
    expect(repeated).toEqual([]);
  });
}

for (const route of ['/products', '/category/shirts']) {
  test(`فهرست ساخت‌یافته‌ی ${route} با کارت‌ها یکی است`, async ({ page }) => {
    await page.goto(route);
    const { listed, cards } = await page.evaluate(() => {
      const graph = [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map((script) => JSON.parse(script.textContent!))
        .find((data) => data['@type'] === 'CollectionPage');
      return {
        listed: graph.mainEntity.itemListElement.map(
          (item: { url: string }) => new URL(item.url).pathname,
        ) as string[],
        cards: [...document.querySelectorAll<HTMLAnchorElement>('main li h3 a')].map(
          (link) => link.pathname,
        ),
      };
    });
    expect(cards.length).toBeGreaterThan(0);
    expect(listed).toEqual(cards);
  });
}

test('سیاست امنیت محتوا فرستاده می‌شود', async ({ page }) => {
  // تخلف از آن خطای کنسول می‌سازد و هر تست دیگری را هم رد می‌کند
  const response = await page.goto('/');
  const policy = response!.headers()['content-security-policy'];
  expect(policy).toContain("object-src 'none'");
  expect(policy).not.toContain('unsafe-eval');
});
