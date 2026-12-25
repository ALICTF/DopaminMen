/** اندازه‌هایی که npm run images می‌سازد و مرورگر از بینشان انتخاب می‌کند */
const WIDTHS = [160, 240, 320, 480, 640];

/** `/images/garments/polo-blue` ← `/images/garments/polo-blue-320.webp` */
export const imageFile = (src: string, width = 640) => `${src}-${width}.webp`;

export const imageSet = (src: string) =>
  WIDTHS.map((width) => `${imageFile(src, width)} ${width}w`).join(', ');
