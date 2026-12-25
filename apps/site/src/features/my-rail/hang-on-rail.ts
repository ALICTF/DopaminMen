'use client';

import { flushSync } from 'react-dom';
import type { Garment } from '@/features/catalog';
import { loadMotion, prefersReducedMotion } from '@/lib/motion';
import styles from './flight.module.css';
import { addToRail, removeFromRail } from './store';

type Pick = { id: Garment['id']; from: Element | null | undefined };

const thumbOf = (id: string) => document.querySelector<HTMLElement>(`[data-rail-item="${id}"]`);
const allThumbs = () => [...document.querySelectorAll<HTMLElement>('[data-rail-item]')];

/**
 * لباس‌ها را به «رگال من» اضافه می‌کند. هر لباس با چوب‌لباسی خودش از میله‌ی بالا
 * برداشته می‌شود، پایین می‌آید و روی میله‌ی رگال من می‌نشیند.
 */
export function hangOnRail(picks: readonly Pick[]) {
  let added: string[] = [];
  flushSync(() => {
    added = addToRail(picks.map((pick) => pick.id));
  });
  // همه از قبل روی رگال‌اند؛ با یک تاب کوتاه جواب می‌دهند
  if (!added.length)
    void import('./nudge').then(({ nudge }) => nudge(picks.map(({ id }) => thumbOf(id)!)));
  picks
    .filter(({ id }) => added.includes(id))
    .forEach(({ id, from }, index) => {
      const cloth = from?.querySelector<HTMLImageElement>('[data-cloth]');
      if (cloth) void fly(cloth, id, index * 70);
    });
}

/** لباس‌هایی که هنوز در راه رگال من‌اند */
const flights = new Map<string, { ghost: HTMLElement; stopped?: boolean; pause?: () => void }>();

async function fly(cloth: HTMLImageElement, id: string, delay: number) {
  if (prefersReducedMotion()) return;
  const thumb = thumbOf(id);
  const hung = thumb?.firstElementChild as HTMLElement | null | undefined;
  const thumbCloth = hung?.querySelector<HTMLImageElement>('[data-cloth]');
  if (!thumb || !hung || !thumbCloth) return;

  // همه‌ی اندازه‌ها پیش از اولین تغییر خوانده می‌شوند
  const start = cloth.getBoundingClientRect();
  const end = hung.getBoundingClientRect();
  const endCloth = thumbCloth.getBoundingClientRect();
  const rising = risingBy(thumb);
  const ratio = start.width / endCloth.width;
  const width = end.width * ratio;
  // جای گیره‌ی میله در مبدأ، از روی جای پارچه حساب می‌شود
  const from = {
    x: start.left - (endCloth.left - end.left) * ratio,
    y: start.top - (endCloth.top - end.top) * ratio,
  };
  const to = { x: end.left + (end.width - width) / 2, y: end.top - rising };

  const ghost = hung.cloneNode(true) as HTMLElement;
  ghost.classList.add(styles.ghost ?? '');
  ghost.style.width = `${width}px`;
  ghost.style.transform = `translate(${from.x}px, ${from.y}px)`;
  // همان فایلی که کاربر می‌بیند؛ بدون دانلود تازه و بدون پرش کیفیت
  copyImages(ghost, cloth);
  thumb.style.opacity = '0';
  document.body.append(ghost);
  const flight: NonNullable<ReturnType<typeof flights.get>> = { ghost };
  flights.set(id, flight);

  try {
    const motion = await loadMotion();
    if (!motion || flight.stopped) return;
    const lean = Math.max(-8, Math.min(8, (from.x - to.x) / 45));
    const lift = Math.min(26, width * 0.09);
    const run = motion.animate(ghost, {
      translateX: [
        { from: from.x, to: from.x, duration: 180 },
        { to: to.x, duration: 660, ease: 'inOut(2.4)' },
      ],
      // اول قلاب از گیره بلند می‌شود، بعد از بالا روی میله می‌نشیند
      translateY: [
        { from: from.y, to: from.y - lift, duration: 180, ease: 'inOut(2)' },
        { to: to.y - 10, duration: 540, ease: 'inOut(2.4)' },
        { to: to.y, duration: 120, ease: 'inOut(2)' },
      ],
      scale: [
        { from: 1, to: 1, duration: 180 },
        { to: 1 / ratio, duration: 660, ease: 'inOut(2.4)' },
      ],
      rotate: [
        { from: 0, to: lean, duration: 480, ease: 'inOut(2)' },
        { to: lean * 0.5, duration: 360, ease: 'inOut(2)' },
      ],
      delay,
    });
    flight.pause = () => run.pause();
    await run;
    settle(motion, thumb, lean * 0.5);
  } finally {
    // اگر در راه برداشته شده باشد، takeFromRail خودش محوش می‌کند
    if (!flight.stopped) {
      ghost.remove();
      flights.delete(id);
    }
    thumb.style.opacity = '';
  }
}

/** پارچه و چوب ghost را با فایل‌های بارشده‌ی مبدأ پر می‌کند. */
function copyImages(ghost: HTMLElement, cloth: HTMLImageElement) {
  const [ghostCloth, ghostHanger] = ghost.querySelectorAll('img');
  const hanger = cloth.nextElementSibling;
  const swap = (image: HTMLImageElement | undefined, source: string) => {
    if (!image || !source) return;
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.src = source;
  };
  swap(ghostCloth, cloth.currentSrc);
  if (hanger instanceof HTMLImageElement) swap(ghostHanger, hanger.currentSrc);
}

/** اگر رگال خالی هنوز در حال بالا آمدن است، چند پیکسل از راهش مانده؟ */
function risingBy(thumb: HTMLElement) {
  const bar = thumb.closest('[data-my-rail]');
  return bar ? new DOMMatrix(getComputedStyle(bar).transform).m42 : 0;
}

/** وزن لباس تازه، خودش و همسایه‌ها را کمی تاب می‌دهد. */
function settle(
  motion: NonNullable<Awaited<ReturnType<typeof loadMotion>>>,
  thumb: HTMLElement,
  angle: number,
) {
  const thumbs = allThumbs();
  const index = thumbs.indexOf(thumb);
  thumbs.slice(Math.max(0, index - 3), index + 2).forEach((item) => {
    const distance = Math.abs(thumbs.indexOf(item) - index);
    motion.animate(item, {
      rotate: [distance ? (angle < 0 ? -1.6 : 1.6) / distance : angle, 0],
      ease: motion.spring({ stiffness: 36, damping: 3.6 }),
    });
  });
}

const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

/** لباس را از «رگال من» برمی‌دارد و جای خالی‌اش را می‌بندد. */
export function takeFromRail(id: Garment['id']) {
  const thumb = thumbOf(id);
  if (!thumb) return removeFromRail(id);
  const focused = thumb === document.activeElement;
  const index = allThumbs().indexOf(thumb);
  if (prefersReducedMotion()) flushSync(() => removeFromRail(id));
  else takeWithMotion(id, thumb);

  // فوکوس صفحه‌کلید به لباس کناری می‌رود، نه به اول صفحه
  if (focused) {
    const rest = allThumbs();
    const next =
      rest[Math.min(index, rest.length - 1)] ??
      document.querySelector<HTMLElement>('[data-my-rail]');
    next?.focus({ preventScroll: true });
  }
}

function takeWithMotion(id: Garment['id'], thumb: HTMLElement) {
  const flight = flights.get(id);
  const hung = thumb.firstElementChild as HTMLElement;
  const box = hung.getBoundingClientRect();
  const ghost = flight?.ghost ?? (hung.cloneNode(true) as HTMLElement);
  const places = new Map(allThumbs().map((item) => [item, item.getBoundingClientRect().left]));

  flushSync(() => removeFromRail(id));

  if (flight) {
    // هنوز نرسیده است؛ از همان‌جا که هست محو می‌شود
    flight.stopped = true;
    flight.pause?.();
    flights.delete(id);
  } else {
    ghost.classList.add(styles.ghost ?? '');
    ghost.style.width = `${box.width}px`;
    document.body.append(ghost);
  }
  const at = flight ? ghost.style.transform : `translate(${box.left}px, ${box.top}px)`;
  ghost
    .animate(
      [
        { transform: at, opacity: 1 },
        { transform: `translateY(-26px) ${at} rotate(-5deg)`, opacity: 0 },
      ],
      { duration: 200, easing: EASE },
    )
    .finished.finally(() => ghost.remove());

  for (const item of allThumbs()) {
    const shift = (places.get(item) ?? 0) - item.getBoundingClientRect().left;
    if (Math.abs(shift) < 1) continue;
    item.parentElement?.animate([{ transform: `translateX(${shift}px)` }, { transform: 'none' }], {
      duration: 260,
      easing: EASE,
    });
  }
}
