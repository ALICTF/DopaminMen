import { contact, otherContact, site } from '@/config/site';
import {
  colorsOf,
  departmentHref,
  departments,
  garments,
  namedShirts,
  otherColorsOf,
  shirtFactsOf,
  shirtHref,
} from '@/features/catalog';
import { questions } from '@/features/wholesale';

export const dynamic = 'force-static';

const line = (name: string, href: string, facts: (string | false | undefined)[]) =>
  `- [${name}](${site.url}${href}): ${facts.filter(Boolean).join('؛ ')}`;

const garmentLines = [...new Set(garments.map(({ model }) => model))].map((model) => {
  const colors = colorsOf(model);
  const { name, detail, fabric, sizes, pack } = colors[0]!;
  return line(name, `/product/${model}`, [
    detail,
    fabric && `پارچه: ${fabric}`,
    sizes && `سایزبندی: ${sizes}`,
    pack && `پک: ${pack}`,
    `رنگ‌بندی: ${[...colors.map(({ color }) => color), ...otherColorsOf(model)].join('، ')}`,
  ]);
});

const shirtLines = namedShirts.map((shirt) => {
  const { colors, sizeCount, length, minimum } = shirtFactsOf(shirt.id);
  return line(`پیراهن ${shirt.name}`, shirtHref(shirt), [
    shirt.look,
    shirt.fabric && `پارچه: ${shirt.fabric}`,
    `سایزبندی: ${shirt.sizes}${sizeCount ? `، در ${sizeCount}` : ''}`,
    length && `قد لباس: ${length}`,
    minimum && `حداقل سفارش: ${minimum}`,
    colors && `رنگ‌بندی: ${colors.join('، ')}`,
  ]);
});

/** خلاصه‌ی برند برای ابزارهای هوش مصنوعی؛ گوگل از این فایل استفاده نمی‌کند. */
export function GET() {
  const body = [
    `# ${site.brandName} (${site.latinName})`,
    `> ${site.description}`,
    `- سایت: ${site.url}\n- تلفن فروش: ${contact.phone.e164}\n- تلگرام فروش: ${contact.salesTelegram}\n- کانال تلگرام: ${contact.channelTelegram}\n- سفارش در بله: ${otherContact.bale}\n- سفارش در روبیکا: ${otherContact.rubika}\n- اینستاگرام: ${otherContact.instagram}`,
    '## صفحه‌ها',
    [
      `- [همه‌ی لباس‌ها](${site.url}/products)`,
      ...departments.map(
        (one) => `- [${one.title}](${site.url}${departmentHref(one)}): ${one.lead}`,
      ),
      `- [شرایط خرید عمده](${site.url}/wholesale)`,
      `- [درباره‌ی دوپامین](${site.url}/about)`,
      `- [تماس و نشانی](${site.url}/contact)`,
    ].join('\n'),
    '## مدل‌ها',
    'قیمت‌ها در سایت نوشته نمی‌شود. برای قیمت همکاری و موجودی، اسم مدل و رنگ را به تلگرام فروش بفرستید.',
    [...garmentLines, ...shirtLines].join('\n'),
    '## سؤال و جواب',
    ...questions.map(({ question, answer }) => `### ${question}\n\n${answer}`),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
