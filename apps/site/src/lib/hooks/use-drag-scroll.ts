import { type RefObject, useEffect, useRef } from 'react';

const THRESHOLD = 5;

/**
 * کشیدن افقی با ماوس. لمس را خود مرورگر انجام می‌دهد.
 * هنگام کشیدن `data-dragging` روی عنصر می‌نشیند.
 * تابع برگشتی می‌گوید آخرین کلیک، پایان یک کشیدن بوده یا نه.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>, onDragEnd?: () => void) {
  const moved = useRef(false);
  const end = useRef(onDragEnd);
  useEffect(() => {
    end.current = onDragEnd;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let start: { x: number; scroll: number } | null = null;

    const down = (event: PointerEvent) => {
      moved.current = false;
      if (event.pointerType === 'mouse' && event.button === 0) {
        start = { x: event.clientX, scroll: element.scrollLeft };
      }
    };
    const move = (event: PointerEvent) => {
      if (!start) return;
      const distance = event.clientX - start.x;
      if (!moved.current && Math.abs(distance) < THRESHOLD) return;
      moved.current = true;
      element.dataset.dragging = '';
      element.scrollLeft = start.scroll - distance;
    };
    const up = () => {
      if (!start) return;
      start = null;
      if (moved.current) {
        delete element.dataset.dragging;
        end.current?.();
      }
    };
    const cancelNative = (event: Event) => event.preventDefault();

    element.addEventListener('pointerdown', down);
    element.addEventListener('dragstart', cancelNative);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      element.removeEventListener('pointerdown', down);
      element.removeEventListener('dragstart', cancelNative);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [ref]);

  return () => moved.current;
}
