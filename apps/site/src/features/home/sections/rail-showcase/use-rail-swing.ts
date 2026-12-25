import { type RefObject, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

const MAX_ANGLE = 9;
/** درجه به ازای هر پیکسل بر ثانیه */
const GAIN = 0.006;
// هر رفت‌وبرگشت حدود ۱٫۳ ثانیه، مثل لباسی سنگین روی چوب‌لباسی
const STIFFNESS = 23;
const DAMPING = 2.8;
/** پایین پارچه با این سرعت دنبال چوب‌لباسی می‌آید */
const CLOTH_FOLLOW = 6;
const CLOTH_BEND = 0.6;

type Pendulum = { element: HTMLElement; angle: number; speed: number; cloth: number; pace: number };

/**
 * هر لباس یک آونگ است که از گیره‌ی میله آویزان شده: با حرکت رگال عقب می‌ماند
 * و بعد از ایستادن چند بار تاب می‌خورد. حلقه فقط هنگام حرکت کار می‌کند.
 */
export function useRailSwing(
  ref: RefObject<HTMLUListElement | null>,
  category: string | null,
  picked: number,
) {
  const lastCategory = useRef(category);
  const lastPicked = useRef(picked);
  const nudge = useRef<(index: number) => void>(undefined);

  useEffect(() => {
    const rail = ref.current;
    if (!rail || prefersReducedMotion()) return;

    const pendulums: Pendulum[] = [...rail.querySelectorAll('button')].map((element, index) => ({
      element,
      angle: 0,
      speed: 0,
      cloth: 0,
      // لباس‌ها کمی با هم فرق دارند تا هم‌زمان و ماشینی تاب نخورند
      pace: 1 + ((index * 7) % 5) * 0.09,
    }));

    let frame = 0;
    let time = 0;
    let position = rail.scrollLeft;
    let velocity = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - time) / 1000, 0.032) || 0.016;
      time = now;
      const next = rail.scrollLeft;
      velocity += ((next - position) / dt - velocity) * 0.18;
      position = next;

      const target = MAX_ANGLE * Math.tanh((-velocity * GAIN) / MAX_ANGLE);
      let moving = Math.abs(velocity) > 4;
      for (const item of pendulums) {
        const pull = (target - item.angle) * STIFFNESS * item.pace;
        item.speed += (pull - item.speed * DAMPING) * dt;
        item.angle += item.speed * dt;
        item.cloth += (item.angle - item.cloth) * CLOTH_FOLLOW * dt;
        moving ||= Math.abs(item.angle) > 0.08 || Math.abs(item.speed) > 0.5;
      }
      for (const { element, angle, cloth } of pendulums) {
        element.style.transform = moving
          ? `rotate(${angle.toFixed(2)}deg) skewX(${((angle - cloth) * CLOTH_BEND).toFixed(2)}deg)`
          : '';
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) delete rail.dataset.moving;
    };
    const wake = () => {
      if (frame) return;
      time = performance.now();
      rail.dataset.moving = '';
      frame = requestAnimationFrame(tick);
    };
    const push = (speedOf: (index: number) => number) => {
      pendulums.forEach((item, index) => (item.speed += speedOf(index)));
      wake();
    };

    // لباسی که باز می‌شود همسایه‌ها را کنار می‌زند؛ هرچه دورتر، ضعیف‌تر
    nudge.current = (index) =>
      push((other) => {
        const distance = other - index;
        return distance === 0 ? 0 : (Math.sign(distance) * 17) / Math.abs(distance);
      });

    if (lastCategory.current !== category) {
      lastCategory.current = category;
      slideIn(rail);
      push(() => 22);
    } else {
      // تکان کوتاه آغاز، تا معلوم باشد رگال حرکت می‌کند
      push((index) => (index % 2 ? 8 : -6));
    }

    rail.addEventListener('scroll', wake, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener('scroll', wake);
      delete rail.dataset.moving;
      for (const { element } of pendulums) element.style.transform = '';
    };
  }, [ref, category]);

  useEffect(() => {
    if (lastPicked.current === picked) return;
    lastPicked.current = picked;
    nudge.current?.(picked);
  }, [picked]);
}

/** لباس‌های دسته‌ی تازه از انتهای میله به جای خودشان سر می‌خورند. */
function slideIn(rail: HTMLElement) {
  [...rail.children].slice(0, 10).forEach((item, index) => {
    item.animate(
      [{ transform: 'translateX(-80px)', opacity: 0 }, { opacity: 1, offset: 0.4 }, {}],
      {
        duration: 520,
        delay: index * 40,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'backwards',
      },
    );
  });
}
