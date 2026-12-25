import { loadMotion } from '@/lib/motion';

/** لباس‌هایی که از قبل روی رگال من‌اند تاب می‌خورند تا کلیک بی‌جواب نماند. */
export async function nudge(thumbs: readonly HTMLElement[]) {
  // فقط خود رگال اسکرول می‌شود، نه صفحه. راست‌به‌چپ: offsetLeft بیرون از دید منفی است
  const item = thumbs.at(-1)?.parentElement;
  if (item?.parentElement) item.parentElement.scrollLeft = Math.min(0, item.offsetLeft - 24);

  const motion = await loadMotion();
  if (!motion) return thumbs.forEach((thumb) => thumb.animate({ opacity: [0.4, 1] }, 200));
  // از زاویه‌ی همین لحظه شروع می‌شود؛ کلیک پشت‌سرهم لباس را نمی‌پراند
  motion.animate([...thumbs], {
    rotate: [
      { to: 5, duration: 240, ease: 'inOut(2)' },
      { to: 0, ease: motion.spring({ stiffness: 36, damping: 3.6 }) },
    ],
  });
}
