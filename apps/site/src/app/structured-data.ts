import { contact, otherContact, site } from '@/config/site';

const id = (name: string) => `${site.url}/#${name}`;

/** برند، سایت و صفحه با شناسه به هم وصل‌اند تا موتورها یک موجودیت ببینند. */
export const homeGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': id('organization'),
      name: site.brandName,
      alternateName: [site.name, site.latinName, 'Dopamine Menswear'],
      // «دوپامین» نام یک انتقال‌دهنده‌ی عصبی هم هست
      disambiguatingDescription: 'برند و تولیدی پوشاک مردانه در مشهد، ایران',
      description: site.description,
      slogan: site.slogan,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      telephone: contact.phone.e164,
      sameAs: [contact.channelTelegram, otherContact.instagram, otherContact.channelBale],
      knowsAbout: ['تولید پوشاک مردانه', 'فروش عمده پوشاک مردانه', ...site.products],
      areaServed: { '@type': 'Country', name: 'ایران' },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: contact.phone.e164,
        url: contact.salesTelegram,
        availableLanguage: 'fa',
      },
      location: contact.offices.map(({ name, address }) => ({
        '@type': 'Place',
        name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${name}، ${address.replace('مشهد، ', '')}`,
          addressLocality: 'مشهد',
          addressCountry: 'IR',
        },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': id('website'),
      url: site.url,
      name: site.brandName,
      alternateName: [site.name, site.latinName],
      inLanguage: 'fa-IR',
      publisher: { '@id': id('organization') },
    },
    {
      '@type': 'WebPage',
      '@id': id('webpage'),
      url: site.url,
      name: site.title,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': id('website') },
      about: { '@id': id('organization') },
    },
  ],
};

type Question = { question: string; answer: string };

/** فقط سؤال‌هایی که در همان صفحه دیده می‌شوند */
export const faqGraph = (path: string, items: readonly Question[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: site.url + path,
  inLanguage: 'fa-IR',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

type Listed = { name: string; href: string };

/** لباس‌های یک صفحه‌ی فهرست، به همان ترتیبی که دیده می‌شوند */
export const collectionGraph = (path: string, name: string, items: readonly Listed[]) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: site.url + path,
  name,
  inLanguage: 'fa-IR',
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: site.url + item.href,
    })),
  },
});

const property = (name: string, value?: string) =>
  value ? [{ '@type': 'PropertyValue', name, value }] : [];

type Product = {
  url: string;
  name: string;
  description: string;
  images: readonly string[];
  colors: readonly string[];
  material?: string;
  sizes?: string;
  pack?: string;
  length?: string;
  minimum?: string;
};

/** قیمت عمداً نیامده است؛ فقط با استعلام گفته می‌شود. */
export const productGraph = ({
  url,
  images,
  colors,
  material,
  sizes,
  pack,
  length,
  minimum,
  ...rest
}: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  ...rest,
  url: site.url + url,
  image: images.map((image) => site.url + image),
  brand: { '@type': 'Brand', name: site.brandName },
  // گره‌ی کامل برند فقط در صفحه‌ی اول است
  manufacturer: {
    '@type': 'Organization',
    '@id': id('organization'),
    name: site.brandName,
    url: site.url,
    telephone: contact.phone.e164,
  },
  audience: { '@type': 'BusinessAudience', name: 'بوتیک‌های لباس مردانه' },
  ...(colors.length && { color: colors }),
  ...(material && { material }),
  additionalProperty: [
    ...property('سایزبندی', sizes),
    ...property('تعداد در پک', pack),
    ...property('قد لباس', length),
    ...property('حداقل سفارش', minimum),
  ],
});
