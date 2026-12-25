import type { Garment, NamedShirt } from '../types';

/** عکس دوم کارت، وقتی عکس «روی زمین» همان رنگ را نداریم */
const byId: Record<string, string> = {
  'trench-brown': 'lamer-trench-rack',
  'fit-shirt-white': 'fit-shirt-rack',
  'fit-shirt-black': 'fit-shirt-colors',
  'hardware-trouser-charcoal': 'hardware-trousers-waist',
  'torino-trouser-cream': 'torino-trousers-rack',
  'hybrid-hoodie-navy': 'hybrid-hoodie-neck',
  jacob: 'jacob-blue',
  arsham: 'arsham-pink',
  arad: 'arad-green',
  kasra: 'kasra-white',
};

const at = (name: string) => `/images/gallery/${name}`;

export const secondPhoto = ({ id }: Pick<Garment, 'id'>) => at(byId[id] ?? `${id}-flat`);
export const secondShirtPhoto = ({ id }: Pick<NamedShirt, 'id'>) => at(byId[id] ?? `${id}-close`);
