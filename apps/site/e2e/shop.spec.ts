import { expect, test } from './test';

const rail = '[data-rail-item]';

test('دسته‌ی رگال، فهرست محصولات زیرش را هم فیلتر می‌کند', async ({ page }) => {
  await page.goto('/');
  const list = page.locator('#products');
  await expect(list.getByRole('heading', { level: 3 })).toHaveCount(8);
  await page.locator('#garments').getByRole('button', { name: 'شلوار', exact: true }).click();
  await expect(list.getByRole('heading', { level: 3 })).toHaveCount(4);
  await expect(page).toHaveURL(/category=trousers/);
  // هیچ شلواری در کانال پرفروش یا شارژ مجدد اعلام نشده است؛ تب خالی دیده نمی‌شود
  await expect(list.getByRole('button', { name: 'پرفروش‌ترین' })).toHaveCount(0);
  await list.getByRole('button', { name: 'نمایش همه‌ی دسته‌ها' }).click();
  await expect(list.getByRole('heading', { level: 3 })).toHaveCount(8);
  await expect(page).not.toHaveURL(/category/);
  await list.getByRole('button', { name: 'شارژ مجدد' }).click();
  await expect(list.getByRole('heading', { level: 3 })).toHaveText(['دورس پلوشرت', 'پیراهن کسرا']);
});

test('انتخاب لباس آخر رگال و بعد کوتاه شدن آن صفحه را نمی‌شکند', async ({ page }) => {
  await page.goto('/?category=trousers');
  const section = page.locator('#garments');
  await section.getByRole('button', { name: 'لباس قبلی' }).click();
  await expect(section.getByRole('heading', { level: 3 })).toHaveText('شلوار فوتر');
  await page.evaluate(() => {
    history.replaceState(null, '', '/?category=jackets-shirts');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(section.getByRole('heading', { level: 3 })).toHaveText('ترنچ‌کت لامر');
});

const queries: [string, string][] = [
  ['پلوشرت', 'دورس پلوشرت'],
  ['پلو شرت مشكي', 'دورس پلوشرت'],
  ['DP-۳۱۸', 'پیراهن کسرا'],
  ['dp 502', 'ترنچ‌کت لامر'],
  ['ترنچ كت', 'ترنچ‌کت لامر'],
];

test('جست‌وجو با نام، کد، رقم فارسی و حروف عربی کار می‌کند', async ({ page }) => {
  await page.goto('/about');
  await page.getByRole('button', { name: 'جست‌وجوی محصول' }).click();
  const dialog = page.getByRole('dialog', { name: 'جست‌وجوی محصول' });
  const input = dialog.getByRole('searchbox');
  await expect(input).toBeFocused();
  for (const [query, name] of queries) {
    await input.fill(query);
    await expect(dialog.getByRole('link').first(), query).toContainText(name);
  }
  await input.fill('کفش');
  await expect(dialog.getByRole('status')).toContainText('پیدا نشد');
  await dialog.getByRole('button', { name: 'پاک کردن جست‌وجو' }).click();
  await expect(input).toHaveValue('');
  await expect(input).toBeFocused();

  await input.fill('پلوشرت مشکی');
  await input.press('Enter');
  await expect(page).toHaveURL(/\/product\/polo-sweatshirt#polo-black$/);
  await expect(dialog).toHaveCount(0);
});

test('پنجره با Escape بسته می‌شود و فوکوس به دکمه‌ی خودش برمی‌گردد', async ({ page }) => {
  await page.goto('/products');
  for (const name of ['جست‌وجوی محصول', /^نمای سریع دورس پلوشرت/]) {
    const opener = page.getByRole('button', { name });
    await opener.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(opener).toBeFocused();
  }
});

test('نمای سریع عکس‌ها را نشان می‌دهد و همان رنگ را به رگال می‌برد', async ({ page }) => {
  await page.goto('/products');
  const card = page.locator('main li', { has: page.getByRole('heading', { name: 'دورس پلوشرت' }) });
  await card.hover();
  await card.getByRole('button', { name: /^نمای سریع/ }).click();
  const dialog = page.getByRole('dialog');
  await expect(
    dialog.getByRole('list', { name: 'عکس‌های این محصول' }).getByRole('button'),
  ).toHaveCount(4);
  await dialog
    .getByRole('group', { name: 'انتخاب رنگ دورس پلوشرت' })
    .getByRole('button', { name: 'مشکی' })
    .click();
  await dialog.getByRole('button', { name: 'افزودن به رگال من' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('[data-rail-item="polo-black"]')).toBeVisible();
  await expect(card.getByText('مشکی، سه‌نخ ماکان')).toBeVisible();
});

test('نمای سریع پیراهن اسم‌دار، استعلام همان پیراهن را می‌سازد', async ({ page }) => {
  await page.goto('/category/shirts');
  const card = page.locator('main li', { has: page.getByRole('heading', { name: 'پیراهن کسرا' }) });
  await card.hover();
  await card.getByRole('button', { name: /^نمای سریع/ }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('زرشکی')).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'استعلام قیمت' })).toHaveAttribute(
    'href',
    new RegExp(encodeURIComponent('پیراهن کسرا')),
  );
});

test('عکس دوم کارت با ماوس یا لمس دیده می‌شود و همه‌ی عکس‌ها سالم‌اند', async ({
  page,
  isMobile,
}) => {
  await page.goto('/products');
  const cards = page.locator('main li:has(h3 a)');
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded();
    if (isMobile) await card.getByRole('button', { name: /^عکس دوم/ }).click();
    else await card.getByRole('heading').hover();
    const photo = card.getByRole('img', { name: /^عکس دیگری از/ });
    await expect(photo).toHaveCSS('opacity', '1');
  }
});

test('علاقه‌مندی می‌ماند، شمرده می‌شود و در صفحه‌ی خودش می‌آید', async ({ page, isMobile }) => {
  await page.goto('/favorites');
  await expect(page.getByText('هنوز محصولی را علامت نزده‌اید.')).toBeVisible();
  await page.locator('main').getByRole('link', { name: 'مشاهده‌ی محصولات' }).click();
  for (const name of [/^علاقه‌مندی: دورس نیم‌زیپ/, 'علاقه‌مندی: پیراهن ماهان']) {
    const like = page.getByRole('button', { name });
    await like.click();
    await expect(like).toHaveAttribute('aria-pressed', 'true');
  }
  if (!isMobile)
    await expect(page.getByRole('link', { name: 'علاقه‌مندی‌ها، ۲ مورد' })).toBeVisible();
  await page.goto('/favorites');
  await expect(page.locator('main h3')).toHaveText(['دورس نیم‌زیپ', 'پیراهن ماهان']);
  await page.getByRole('button', { name: 'علاقه‌مندی: پیراهن ماهان' }).click();
  await expect(page.locator('main h3')).toHaveCount(1);
});

test('شمارنده‌ی سربرگ با رگال من یکی است و به آن می‌رود', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: /^افزودن دورس پلوشرت/ }).click();
  await expect(page.locator(rail)).toHaveCount(1);
  await page.evaluate(() => scrollTo(0, 0));
  await page.getByRole('button', { name: 'رفتن به رگال من، ۱ مورد' }).click();
  await expect(page.locator('[data-my-rail]')).toBeFocused();
});

test('کد نمونه در پیام فروش، گوگل و llms.txt نمی‌آید', async ({ page, request }) => {
  await page.goto('/category/shirts');
  await expect(page.getByText('کد نمونه').first()).toBeVisible();
  const asks = await page
    .locator('main a[href*="t.me"]')
    .evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  const llms = await (await request.get('/llms.txt')).text();
  expect([...asks, ...data, llms].join(' ')).not.toContain('DP-');
});

test('سربرگ در هیچ عرضی روی هم نمی‌افتد', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 360, 390, 768, 821, 900, 960, 1024, 1041, 1100, 1181, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const overlap = await page.locator('header').evaluate((header) => {
      const boxes = [...header.querySelectorAll('a, button')]
        .filter((item) => !item.closest('[popover]'))
        .map((item) => item.getBoundingClientRect())
        .filter((box) => box.width > 0)
        .sort((a, b) => a.left - b.left);
      return boxes.some((box, index) => {
        const next = boxes[index + 1];
        return box.left < 0 || box.right > innerWidth || (next && box.right > next.left + 1);
      });
    });
    expect(overlap, `عرض ${width}`).toBe(false);
  }
});
