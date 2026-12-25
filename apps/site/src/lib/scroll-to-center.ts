import { prefersReducedMotion } from './motion';

/** اسکرول افقی یک ردیف تا عنصر وسط بیاید؛ در راست‌به‌چپ هم درست کار می‌کند. */
export function scrollToCenter(row: HTMLElement, item: Element, instant = false) {
  const a = row.getBoundingClientRect();
  const b = item.getBoundingClientRect();
  const distance = b.left + b.width / 2 - a.left - a.width / 2;
  if (Math.abs(distance) < 1) return;
  // مقصد مطلق است؛ scrollBy در ردیف چسبنده ممکن است یک لباس جلوتر بایستد
  row.scrollTo({
    left: row.scrollLeft + distance,
    behavior: instant || prefersReducedMotion() ? 'instant' : 'smooth',
  });
}
