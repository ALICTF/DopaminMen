import { expect, test } from './test';

test.beforeEach(({ page }) => page.goto('/').then(() => undefined));

test('لباس روی رگال من می‌رود، می‌ماند و برداشته می‌شود', async ({ page }) => {
  const bar = page.getByRole('complementary', { name: 'رگال من' });
  const send = bar.getByText('استعلام قیمت');

  const add = page.locator('#garments').getByRole('button', { name: 'افزودن به رگال من' });
  await expect(send).toBeHidden();
  await page.getByRole('button', { name: 'دورس پلوشرت، استخوانی', exact: true }).first().click();
  await add.click();
  await expect(bar.getByRole('listitem')).toHaveCount(1);
  await expect(bar.getByRole('status')).toHaveText('رگال من، ۱ لباس');
  await expect(send).toHaveAttribute('href', /t\.me\/tolidi_dopamine\?text=/);

  await page.reload();
  await expect(bar.getByRole('button')).toHaveCount(1);
  await bar.getByRole('button').click();
  await expect(bar.getByRole('button')).toHaveCount(0);
});

test('هر دسته رگال خودش را نشان می‌دهد', async ({ page }) => {
  const section = page.locator('#garments');
  const rail = section.getByRole('list', { name: 'رگال لباس‌ها' });
  const all = await rail.getByRole('button').count();

  await section.getByRole('button', { name: 'شلوار', exact: true }).click();
  await expect(rail.getByRole('button')).toHaveCount(5);
  // مشخصات کامل از همان اول دیده می‌شود
  await expect(section.getByText('با استعلام')).toBeVisible();
  await expect(section.getByRole('heading', { level: 3 })).toHaveText('شلوار مخمل کبریتی');
  await section.getByRole('button', { name: 'لباس قبلی' }).click();
  await expect(section.getByRole('heading', { level: 3 })).toHaveText('شلوار فوتر');

  await section.getByRole('button', { name: 'همه', exact: true }).click();
  await expect(rail.getByRole('button')).toHaveCount(all);
});

test('لباس‌ها با اسکرول رگال تاب می‌خورند و آرام می‌گیرند', async ({ page }) => {
  const rail = page.getByRole('list', { name: 'رگال لباس‌ها' });
  await expect(rail).not.toHaveAttribute('data-moving', /.*/);
  const peak = await rail.evaluate(async (element) => {
    let max = 0;
    // سرعت با زمان سنجیده می‌شود، نه با تعداد فریم؛ دستگاه کند هم همان اسکرول را می‌بیند
    const start = performance.now();
    const from = element.scrollLeft;
    for (let time = 0; time < 420; time = performance.now() - start) {
      element.scrollLeft = from - time * 1.5;
      await new Promise(requestAnimationFrame);
      const angle = /rotate\((-?[\d.]+)/.exec(
        element.querySelectorAll('button')[4]!.style.transform,
      );
      max = Math.max(max, Math.abs(Number(angle?.[1] ?? 0)));
    }
    return max;
  });
  // تاب دیده شود، ولی تند و اغراق‌شده نباشد
  expect(peak).toBeGreaterThan(2);
  expect(peak).toBeLessThan(13);
  await expect(rail).not.toHaveAttribute('data-moving', /.*/);
});

test('ست دو تکه و همه‌ی رنگ‌های یک مدل بدون تکرار اضافه می‌شوند', async ({ page }) => {
  const thumbs = page.getByRole('complementary', { name: 'رگال من' }).getByRole('button');
  await page.locator('#sets').getByRole('button', { name: 'افزودن به رگال من' }).click();
  await expect(thumbs).toHaveCount(2);
  await page.goto('/product/polo-sweatshirt');
  const all = page.getByRole('button', { name: 'افزودن هر ۸ رنگ به رگال من' });
  await all.click();
  const count = await thumbs.count();
  expect(count).toBeGreaterThanOrEqual(8);
  await all.click();
  await expect(thumbs).toHaveCount(count);
});

test('فلش‌ها لباس و ست را عوض می‌کنند', async ({ page }) => {
  const rail = page.locator('#garments');
  await rail.getByRole('button', { name: 'دورس پلوشرت، استخوانی', exact: true }).click();
  await rail.getByRole('button', { name: 'لباس بعدی' }).click();
  await expect(rail.locator('li [aria-pressed=true][aria-label]')).toHaveAttribute(
    'aria-label',
    'دورس پلوشرت، نوک‌مدادی',
  );

  const label = page.locator('#sets [aria-live]').first();
  await expect(label).toHaveText('دورس پلوشرت، نوک‌مدادی');
  await page.getByRole('button', { name: 'بالاتنه‌ی بعدی' }).click();
  await expect(label).toHaveText('دورس پلوشرت، استخوانی');
});

test('دایره‌های رنگ، همان مدل را روی رگال عوض می‌کنند', async ({ page }) => {
  const rail = page.locator('#garments');
  await rail.getByRole('button', { name: 'دورس پلوشرت، استخوانی', exact: true }).click();
  await rail
    .getByRole('group', { name: 'انتخاب رنگ' })
    .getByRole('button', { name: 'مشکی' })
    .click();
  await expect(rail.locator('li [aria-pressed=true][aria-label]')).toHaveAttribute(
    'aria-label',
    'دورس پلوشرت، مشکی',
  );
});

test('انتخاب اسم پیراهن عکس را عوض می‌کند', async ({ page }) => {
  const shirts = page.locator('#shirts');
  await shirts.getByRole('button', { name: 'ماهان' }).click();
  await expect(shirts.getByText('سوفیا ژاکارد')).toBeVisible();
  // ماوس کنار می‌رود تا اسکرول، نام دیگری را زیر آن نبرد
  await page.mouse.move(0, 0);
  const figure = shirts.locator('figure > div');
  await figure.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      figure.evaluate((element) => {
        const layers = [...element.children] as HTMLElement[];
        const top = layers.reduce((a, b) =>
          (Number(getComputedStyle(b).zIndex) || 0) > (Number(getComputedStyle(a).zIndex) || 0)
            ? b
            : a,
        );
        return top.querySelector('img')?.alt;
      }),
    )
    .toContain('ماهان');
});

test('صفحه سرریز افقی، عکس خراب و جابه‌جایی چیدمان ندارد', async ({ page }) => {
  const shift = await page.evaluate(async () => {
    let total = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<
        PerformanceEntry & { value: number; hadRecentInput: boolean }
      >) {
        if (!entry.hadRecentInput) total += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    return total;
  });
  expect(shift).toBeLessThan(0.05);

  const { overflow, broken } = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    broken: [...document.images].filter((image) => image.complete && !image.naturalWidth).length,
  }));
  expect(overflow).toBe(0);
  expect(broken).toBe(0);
});

test('لباس با چوب‌لباسی خودش روی رگال پایین می‌نشیند', async ({ page }) => {
  const rail = page.locator('#garments');
  await rail.getByRole('button', { name: 'دورس پلوشرت، استخوانی', exact: true }).click();
  await page.evaluate(() => {
    new MutationObserver((records) => {
      for (const node of records.flatMap((record) => [...record.addedNodes])) {
        if (node instanceof HTMLElement && node.querySelector('[data-cloth]')) {
          const sources = [...node.querySelectorAll('img')].map((image) => image.src);
          document.body.dataset.flight = sources.join(' ');
        }
      }
    }).observe(document.body, { childList: true });
  });
  await rail.getByRole('button', { name: 'افزودن به رگال من' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-flight', /polo-ivory.*hanger-in-polo/);

  const thumb = page.locator('[data-rail-item="polo-ivory"]');
  await expect(thumb).toHaveCSS('opacity', '1');
  await expect(thumb.locator('img[src*="hanger"]')).toBeVisible();
  await expect(page.locator('body > span')).toHaveCount(0);
});

test('منوی گوشی باز می‌شود و با انتخاب بسته می‌شود', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'منوی گوشی فقط در صفحه‌ی باریک است');
  const menu = page.locator('#site-menu');
  await page.getByRole('button', { name: 'باز کردن منو' }).click();
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'شرایط همکاری' }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/wholesale$/);
});

for (const width of [320, 600, 720, 768, 844, 1024]) {
  test(`متن بخش آبی در عرض ${width} زیر لباس نمی‌رود`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const overlap = await page.evaluate(() => {
      const figure = document.querySelector('[role="img"][aria-label^="دورس نیم‌زیپ"]')!;
      const cloth = figure.querySelector('[data-cloth]')!.getBoundingClientRect();
      const title = figure.parentElement!.querySelector('h2')!.getBoundingClientRect();
      const x = Math.min(cloth.right, title.right) - Math.max(cloth.left, title.left);
      const y = Math.min(cloth.bottom, title.bottom) - Math.max(cloth.top, title.top);
      return x > 0 && y > 0;
    });
    expect(overlap).toBe(false);
  });
}

for (const width of [320, 360, 390]) {
  test(`سربرگ در عرض ${width} از صفحه بیرون نمی‌زند`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    const button = page.getByRole('button', { name: 'باز کردن منو' });
    // ناحیه‌ی لمس از نشان بزرگ‌تر است؛ خود نشان باید با حاشیه‌ی صفحه تراز باشد
    expect((await button.boundingBox())!.x).toBeGreaterThanOrEqual(0);
    expect((await button.locator('svg').boundingBox())!.x).toBeGreaterThanOrEqual(15);
  });
}

test('هیرو دوپامین را معرفی می‌کند و اسلایدها عوض می‌شوند', async ({ page }) => {
  const hero = page.locator('#about');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('تولیدی پوشاک مردانه');
  await hero.getByRole('button', { name: 'همکاری با بوتیک' }).click();
  await expect(hero.getByRole('heading', { name: 'بازار فروشگاهتان حفظ می‌شود' })).toBeVisible();
  // با انتخاب کاربر، پخش خودکار می‌ایستد
  await expect(hero.getByRole('button', { name: 'پخش اسلایدر' })).toBeVisible();
  await expect(hero).not.toHaveAttribute('data-playing', /.*/);
});

test('داده‌ی ساختاریافته برند و صفحه را معرفی می‌کند', async ({ page, request }) => {
  const graph = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent())!,
  )['@graph'] as Array<{ '@type': string }>;
  expect(graph.map((node) => node['@type'])).toEqual(['Organization', 'WebSite', 'WebPage']);
  expect(await (await request.get('/llms.txt')).text()).toContain('پوشاک دوپامین');
});

test('هیچ بخشی با خط صاف و رنگ یک‌باره از بخش بعدی جدا نمی‌شود', async ({ page }) => {
  const sections = page.locator('main > section, footer');
  await expect(sections).toHaveCount(9);
  const hard = await sections.evaluateAll(
    (all) =>
      all.filter((section) => {
        const { backgroundColor, borderTopLeftRadius } = getComputedStyle(section);
        return backgroundColor !== 'rgba(0, 0, 0, 0)' && parseFloat(borderTopLeftRadius) < 16;
      }).length,
  );
  expect(hard).toBe(0);
});

test('سربرگ با پایین رفتن کنار می‌رود و با بالا آمدن برمی‌گردد', async ({ page }) => {
  const header = page.getByRole('banner');
  await page.mouse.move(200, 300);
  for (let step = 0; step < 6; step += 1) await page.mouse.wheel(0, 300);
  await expect(header).not.toBeInViewport();
  await page.mouse.wheel(0, -200);
  await expect(header).toBeInViewport({ ratio: 0.95 });
});

test('دکمه‌ی پیراهن، اسم همان پیراهن را در پیام می‌نویسد', async ({ page }) => {
  const shirts = page.locator('#shirts');
  await shirts.getByRole('button', { name: 'ماهان' }).click();
  await expect(shirts.getByRole('link', { name: 'استعلام قیمت ماهان' })).toHaveAttribute(
    'href',
    new RegExp(encodeURIComponent('پیراهن ماهان')),
  );
});

test('لباس تازه روی رگال من در دید می‌ماند', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.evaluate(() =>
    localStorage.setItem('dopamine:my-rail', JSON.stringify(['polo-matcha', 'corduroy-navy'])),
  );
  await page.reload();
  const thumbs = page.getByRole('complementary', { name: 'رگال من' }).getByRole('button');
  await expect(thumbs).toHaveCount(2);
  for (const thumb of await thumbs.all()) await expect(thumb).toBeInViewport();
});

test('در گوشی متن‌ها وسط‌چین‌اند', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const aligns = await page
    .locator('main h1, main h2, main h3, main p, footer h2, footer p')
    .evaluateAll((texts) => [...new Set(texts.map((text) => getComputedStyle(text).textAlign))]);
  expect(aligns).toEqual(['center']);
});

test('سؤال‌ها با حرکت نرم باز و بسته می‌شوند', async ({ page }) => {
  const item = page.locator('#faq details').nth(1);
  await item.scrollIntoViewIfNeeded();
  const height = () => item.evaluate((element) => element.getBoundingClientRect().height);
  const closed = await height();
  await item.locator('summary').click();
  await expect(item.locator('p')).toBeVisible();
  const running = await item.evaluate((element) => element.getAnimations({ subtree: true }).length);
  expect(running).toBeGreaterThan(0);
  await expect.poll(height).toBeGreaterThan(closed + 40);
  await item.locator('summary').click();
  await expect.poll(height).toBe(closed);
});
