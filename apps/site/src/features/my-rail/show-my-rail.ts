import { prefersReducedMotion } from '@/lib/motion';

/** رگال پایین صفحه را با یک حرکت کوتاه نشان می‌دهد و فوکوس را به آن می‌برد. */
export function showMyRail() {
  const bar = document.querySelector<HTMLElement>('[data-my-rail]');
  if (!bar) return;
  bar.focus({ preventScroll: true });
  if (prefersReducedMotion()) return;
  const thumbs = [...bar.querySelectorAll<HTMLElement>('[data-rail-item]')];
  if (thumbs.length) void import('./nudge').then(({ nudge }) => nudge(thumbs));
  else
    bar.animate({ translate: ['0 0', '0 -10px', '0 0'] }, { duration: 360, easing: 'ease-in-out' });
}
