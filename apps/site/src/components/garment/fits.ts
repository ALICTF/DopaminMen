import data from './fits.json';

export type GarmentImage = keyof typeof data;

export type Fit = {
  /** ابعاد عکس، برای رزرو جا */
  width: number;
  height: number;
  /** لایه‌ی چوب یا گیره که روی عکس می‌نشیند */
  hanger: string;
  /** جای لایه، درصدی از ابعاد عکس */
  left: number;
  top: number;
  hangerWidth: number;
  /** فاصله‌ی گیره‌ی میله تا بالای عکس، درصدی از پهنا */
  drop: number;
  /** جابه‌جایی افقی تا مرکز یقه زیر گیره بیفتد، درصدی از پهنا */
  shift: number;
};

export const fits: Record<GarmentImage, Fit> = data;

/** فاصله‌ی گیره تا پایین لباس، نسبت به پهنای لباس */
export const hangLength = (image: GarmentImage) => {
  const { drop, height, width } = fits[image];
  return drop / 100 + height / width;
};
