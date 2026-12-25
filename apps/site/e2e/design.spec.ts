import { expect, test } from './test';

const NEW_GARMENTS = [
  'trench-brown',
  'fit-shirt-white',
  'hardware-trouser-charcoal',
  'torino-trouser-cream',
  'hybrid-hoodie-navy',
];

test('هر کارت پیراهن دکمه‌ی استعلام قیمت همان پیراهن را دارد', async ({ page }) => {
  await page.goto('/category/shirts');
  const asks = page.getByRole('link', { name: /^استعلام قیمت پیراهن / });
  const cards = page.locator('main li:has(h3 a[href$="-shirt"])');
  await expect(asks).toHaveCount(await cards.count());

  const ask = asks.first();
  const name = (await ask.getAttribute('aria-label'))!.replace('استعلام قیمت ', '');
  const text = new URL((await ask.getAttribute('href'))!).searchParams.get('text');
  expect(text).toContain(name);
  // پیوند سراسری کارت روی دکمه نمی‌افتد
  await ask.scrollIntoViewIfNeeded();
  await ask.click({ trial: true });
});

test('کلیک دوباره روی لباس‌های روی رگال، تکراری نمی‌سازد و آن‌ها را تاب می‌دهد', async ({
  page,
}) => {
  await page.goto('/');
  const add = page.locator('#sets').getByRole('button', { name: 'افزودن به رگال من' });
  await add.click();
  const thumbs = page.locator('[data-rail-item]');
  await expect(thumbs).toHaveCount(2);
  await expect(page.locator('body > span')).toHaveCount(0);

  const angle = () =>
    thumbs.first().evaluate((item) => {
      const { a, b } = new DOMMatrix(getComputedStyle(item).transform);
      return Math.abs((Math.atan2(b, a) * 180) / Math.PI);
    });
  await expect.poll(angle, { timeout: 10_000 }).toBeLessThan(0.05);
  await add.click();
  await expect.poll(angle, { intervals: [30] }).toBeGreaterThan(2);
  await expect(thumbs).toHaveCount(2);
});

test('هیچ کنترلی با فوکوس صفحه‌کلید پشت رگال من نمی‌ماند', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/wholesale');
  const covered: string[] = [];
  for (let step = 0; step < 60; step++) {
    await page.keyboard.press('Tab');
    const hidden = await page.evaluate(() => {
      const item = document.activeElement;
      const bar = document.querySelector('[data-my-rail]');
      if (!bar || bar.contains(item) || !item?.matches('a, button, input, summary')) return null;
      const box = item.getBoundingClientRect();
      const top = bar.getBoundingClientRect().top;
      return box.height < 200 && box.bottom > top + 1 ? item.outerHTML.slice(0, 120) : null;
    });
    if (hidden) covered.push(hidden);
  }
  expect(covered).toEqual([]);
});

test('لباس‌های تازه در صفحه‌ی محصول و کالکشن از قاب بیرون نمی‌زنند', async ({ page }) => {
  for (const path of [
    '/product/hardware-trousers',
    '/product/torino-trousers',
    '/product/fit-shirt',
    '/product/lamer-trench',
    '/product/hybrid-hoodie',
    '/products',
  ]) {
    await page.goto(path);
    const spill = await page.locator('main [class*=stage]').evaluateAll((stages) =>
      stages.map((stage) => {
        const cloth = stage.querySelector('[data-cloth]');
        if (!cloth) return 0;
        return cloth.getBoundingClientRect().bottom - stage.getBoundingClientRect().bottom;
      }),
    );
    expect(spill.length, path).toBeGreaterThan(0);
    expect(Math.max(...spill), path).toBeLessThanOrEqual(0);
  }
});

test('بلندترین لباس روی رگال من بریده نمی‌شود', async ({ page }) => {
  await page.addInitScript(
    (ids) => localStorage.setItem('dopamine:my-rail', JSON.stringify(ids)),
    NEW_GARMENTS,
  );
  await page.goto('/products');
  await expect(page.locator('[data-rail-item]')).toHaveCount(NEW_GARMENTS.length);
  const bar = page.locator('[data-my-rail]');
  // رگال با حرکت بالا می‌آید؛ هر دو اندازه در یک لحظه خوانده می‌شوند
  const room = await bar.evaluate((element) => {
    const bottoms = [...element.querySelectorAll('[data-rail-item] [data-cloth]')].map(
      (cloth) => cloth.getBoundingClientRect().bottom,
    );
    return element.getBoundingClientRect().bottom - Math.max(...bottoms);
  });
  expect(room).toBeGreaterThanOrEqual(0);
});

test('گیره‌ی چوب‌لباسی صفحه‌ی ۴۰۴ وسط میله است', async ({ page, problems }) => {
  await page.goto('/nothing');
  const gap = await page.locator('main').evaluate((main) => {
    const middle = (selector: string) => {
      const box = main.querySelector(selector)!.getBoundingClientRect();
      return box.top + box.height / 2;
    };
    return Math.abs(middle('[class*=bar]') - middle('[class*=peg]'));
  });
  expect(gap).toBeLessThanOrEqual(2);
  // خود پاسخ ۴۰۴ در این صفحه خطا نیست
  problems.length = 0;
});

test('دکمه‌ی صفحه‌ی محصول پس از افزودن کم‌رنگ می‌شود', async ({ page }) => {
  await page.goto('/product/fit-shirt');
  const fill = (name: string) =>
    page
      .locator('main')
      .getByRole('button', { name })
      .first()
      .evaluate((button) => getComputedStyle(button).backgroundColor);
  const before = await fill('افزودن به رگال من');
  await page.locator('main').getByRole('button', { name: 'افزودن به رگال من' }).first().click();
  await expect.poll(() => fill('برداشتن از رگال من')).not.toBe(before);
});

test('در گوشی هدف‌های لمسی ۴۴ پیکسل‌اند و لباس در نمای اول کالکشن دیده می‌شود', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/products');
  const sizes = await page
    .locator('main li [class*=colors] button')
    .evaluateAll((all) => all.map((button) => button.getBoundingClientRect().width));
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);

  const seen = await page.evaluate(
    () =>
      document.querySelector('[data-my-rail]')!.getBoundingClientRect().top -
      document.querySelector('main [data-cloth]')!.getBoundingClientRect().top,
  );
  expect(seen).toBeGreaterThan(60);
});

test('در عرض ۳۲۰ دکمه‌ی توقف اسلایدر و متن دکمه‌ی کارت‌ها جا می‌شوند', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const pause = await page
    .getByRole('button', { name: /توقف|پخش/ })
    .first()
    .boundingBox();
  expect(pause!.x).toBeGreaterThanOrEqual(0);

  await page.goto('/products');
  const add = page
    .locator('main li')
    .getByRole('button', { name: /به رگال من$/ })
    .first();
  const lines = await add.evaluate((button) => {
    const range = document.createRange();
    range.selectNodeContents(button);
    return new Set([...range.getClientRects()].map((box) => Math.round(box.top))).size;
  });
  expect(lines).toBe(1);
});

test('سرستون‌های فوتر هم‌ترازند', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about');
  const tops = await page
    .locator('footer h3, footer h2')
    .evaluateAll((all) => all.map((heading) => heading.getBoundingClientRect().top));
  expect(tops.length).toBeGreaterThan(1);
  expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(24);
});
