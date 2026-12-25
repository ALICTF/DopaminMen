import { useSyncExternalStore } from 'react';

const EMPTY: readonly never[] = [];

/**
 * فهرستی که در مرورگر می‌ماند و بین زبانه‌ها هماهنگ است.
 * `valid` چیزی را که دیگر در کاتالوگ نیست کنار می‌گذارد.
 */
export function createSavedList<T extends string>(
  key: string,
  valid: (id: string) => T | undefined,
) {
  let items: readonly T[] | undefined;
  const listeners = new Set<() => void>();

  const read = (): readonly T[] => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      return Array.isArray(saved) ? saved.flatMap((id) => valid(String(id)) ?? []) : EMPTY;
    } catch {
      return EMPTY;
    }
  };
  const get = () => (items ??= read());

  const commit = (next: readonly T[]) => {
    items = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // حافظه پر یا بسته است؛ انتخاب تا بستن صفحه می‌ماند
    }
    listeners.forEach((notify) => notify());
  };

  const subscribe = (notify: () => void) => {
    const fromOtherTab = (event: StorageEvent) => {
      if (event.key !== key) return;
      items = read();
      notify();
    };
    listeners.add(notify);
    window.addEventListener('storage', fromOtherTab);
    return () => {
      listeners.delete(notify);
      window.removeEventListener('storage', fromOtherTab);
    };
  };

  return {
    use: () => useSyncExternalStore(subscribe, get, () => EMPTY as readonly T[]),
    /** موردهای تازه را اضافه می‌کند و فقط همان‌ها را برمی‌گرداند. */
    add(wanted: readonly T[]): T[] {
      const added = wanted.filter((id) => !get().includes(id));
      if (added.length) commit([...get(), ...added]);
      return added;
    },
    remove: (id: T) => commit(get().filter((item) => item !== id)),
  };
}
