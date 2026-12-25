import { expect, test } from './test';

const LD = /<script type="application\/ld\+json">(.*?)<\/script>/gs;
type Node = Record<string, unknown>;
const graphs = (html: string) =>
  [...html.matchAll(LD)].map((match) => JSON.parse(match[1]!) as Node);

test('هر صفحه‌ی نقشه‌ی سایت عنوان و توضیح یکتا و داده‌ی ساختاریافته‌ی سالم دارد', async ({
  request,
}) => {
  test.setTimeout(180_000);
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]!).pathname);
  const seen = { title: new Map<string, string>(), description: new Map<string, string>() };
  const withFaq: string[] = [];
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    const found = {
      title: html.match(/<title>(.*?)<\/title>/)?.[1] ?? '',
      description: html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? '',
    };
    for (const key of ['title', 'description'] as const) {
      expect(found[key], `${key} ${path}`).not.toBe('');
      expect(seen[key].get(found[key]), `${key} تکراری در ${path}`).toBeUndefined();
      seen[key].set(found[key], path);
    }
    const data = graphs(html);
    if (path !== '/privacy') expect(data.length, path).toBeGreaterThan(0);
    if (JSON.stringify(data).includes('"FAQPage"')) withFaq.push(path);
    if (path.startsWith('/product/')) {
      const product = data.find((node) => node['@type'] === 'Product')!;
      expect(product.manufacturer, path).toMatchObject({ '@type': 'Organization' });
      expect(product.offers, path).toBeUndefined();
      expect((product.image as string[]).length, path).toBeGreaterThan(0);
      expect(html, path).toContain('property="og:site_name"');
    }
  }
  expect(withFaq).toEqual(['/wholesale']);
});

test('سؤال‌های داده‌ی ساختاریافته در صفحه‌ی خرید عمده دیده می‌شوند', async ({ page }) => {
  await page.goto('/wholesale');
  const faq = graphs(await page.content()).find((node) => node['@type'] === 'FAQPage')!;
  const names = (faq.mainEntity as { name: string }[]).map(({ name }) => name);
  await expect(page.locator('#faq h3')).toHaveText(names);
  expect(names).toContain('پول سفارش را به کدام حساب واریز کنم؟');
});

test('همه‌ی مدل‌ها در llms.txt هستند و پیوندهایش باز می‌شوند', async ({ request, baseURL }) => {
  test.setTimeout(180_000);
  const text = await (await request.get('/llms.txt')).text();
  const xml = await (await request.get('/sitemap.xml')).text();
  const links = [...text.matchAll(/\]\((.*?)\)/g)].map((match) => new URL(match[1]!).pathname);
  const products = [...xml.matchAll(/<loc>[^<]*?(\/product\/[^<]+)<\/loc>/g)].map((m) => m[1]!);
  expect(products.length).toBeGreaterThan(0);
  expect(links).toEqual(expect.arrayContaining(products));
  for (const path of links) {
    expect((await request.get(new URL(path, baseURL).href)).status(), path).toBe(200);
  }
});

test('صفحه‌ی پیراهن رنگ‌بندی اعلام‌شده را می‌گوید', async ({ page }) => {
  await page.goto('/product/arash-shirt');
  const main = page.locator('main');
  await expect(main).toContainText(
    'رنگ‌بندی: سفید، مشکی، سورمه‌ای، بنفش، آبی آسمانی، صورتی. موجودی هر رنگ با استعلام',
  );
  await expect(main).toContainText('۴۰ تا ۵۰، در ۴ سایز');
  await page.goto('/product/kasra-shirt');
  await expect(main).toContainText('۶ عدد');
  await page.goto('/product/arad-shirt');
  await expect(main).toContainText('رنگ‌بندی: سبز صدری، مشکی، کرم.');
});

test('کارت بله و روبیکا در گوشی باریک جا می‌شود', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/contact');
  const card = page.locator('main li').filter({ hasText: '@dopamine_ad2026' });
  await expect(card).toContainText('@Tolidi_Doppamin');
  await expect(card.getByRole('link', { name: 'کانال بله' })).toHaveAttribute(
    'href',
    'https://ble.ir/tolidi_doppamin',
  );
  await expect(card.getByRole('link', { name: 'صفحه‌ی اینستاگرام' })).toBeVisible();
  const fits = await card.evaluate(
    (element) =>
      element.scrollWidth <= element.clientWidth &&
      document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  );
  expect(fits).toBe(true);
});
