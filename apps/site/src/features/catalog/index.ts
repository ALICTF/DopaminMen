export { ColorChoice } from './components/color-choice/color-choice';
export { Specs } from './components/specs/specs';
export { categories } from './data/categories';
export { CODE_LABEL, codeOf } from './data/codes';
export { type Department, departmentHref, departmentOf, departments } from './data/departments';
export {
  colorsOf,
  findGarment,
  garmentHref,
  garments,
  garmentTitle,
  getGarment,
  isTrouser,
} from './data/garments';
// عکس‌های گالری از خود data/gallery وارد می‌شوند تا فهرست بلندشان به کد مرورگر نرود
export type { Photo } from './data/gallery';
export { secondPhoto, secondShirtPhoto } from './data/second-photo';
export { type Shelf, shelves } from './data/shelves';
export { sizeLabel } from './size-label';
export { otherColorsOf } from './data/other-colors';
export { type ShirtFacts, shirtFactsOf } from './data/shirt-facts';
export { namedShirts, shirtHref, shirtSlug } from './data/shirts';
export type { Garment, GarmentKind, NamedShirt, Tone } from './types';
