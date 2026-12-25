import { expect, test } from './test';

const products = [
  'lamer-jacket',
  'polo-sweatshirt',
  'torino-trousers',
  'arad-shirt',
  'mahan-shirt',
];

for (const slug of products) {
  test(`${slug} عکس‌های دیگرش را نشان می‌دهد`, async ({ page }) => {
    await page.goto(`/product/${slug}`);
    const thumbs = page.getByRole('list', { name: 'عکس‌های این محصول' }).getByRole('button');
    expect(await thumbs.count()).toBeGreaterThan(1);
    await thumbs.last().click();
    await expect(thumbs.last()).toHaveAttribute('aria-pressed', 'true');
    const alt = await thumbs.last().getByRole('img').getAttribute('alt');
    expect(alt?.length).toBeGreaterThan(8);
    const large = page.locator('main').getByAltText(alt!).first();
    await expect
      .poll(() => large.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(100);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await thumbs.first().click();
    await expect(thumbs.first()).toHaveAttribute('aria-pressed', 'true');
  });
}

test('با عوض شدن رنگ، عکس‌های همان رنگ می‌آید و لباس هنوز روی رگال می‌نشیند', async ({ page }) => {
  await page.goto('/product/polo-sweatshirt#polo-black');
  const list = page.getByRole('list', { name: 'عکس‌های این محصول' });
  await expect(list.getByAltText('دورس پلوشرت، رنگ مشکی', { exact: true })).toBeVisible();
  await list.getByRole('button').nth(1).click();
  await page.getByRole('button', { name: 'افزودن به رگال من' }).first().click();
  await expect(
    page.getByRole('complementary', { name: 'رگال من' }).getByRole('button'),
  ).toHaveCount(1);
});
