type Engine = typeof import('./engine');

let engine: Promise<Engine> | undefined;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** موتور انیمیشن را بار می‌کند؛ اگر کاربر حرکت کم بخواهد، null. */
export async function loadMotion(): Promise<Engine | null> {
  if (prefersReducedMotion()) return null;
  engine ??= import('./engine');
  return engine;
}

/** کار را بعد از آرام شدن مرورگر اجرا می‌کند و تابع لغو برمی‌گرداند. */
export function whenIdle(task: () => void): () => void {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(task, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(task, 300);
  return () => clearTimeout(id);
}
