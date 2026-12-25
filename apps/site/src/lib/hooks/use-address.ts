import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener('popstate', notify);
  window.addEventListener('hashchange', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('popstate', notify);
    window.removeEventListener('hashchange', notify);
  };
}

/** نشانی را بدون بار شدن صفحه و بدون پر کردن تاریخچه عوض می‌کند. */
function replace(url: URL) {
  window.history.replaceState(null, '', url);
  listeners.forEach((notify) => notify());
}

const empty = () => '';

/** انتخاب کاربر در نشانی می‌ماند تا با «بازگشت» یا فرستادن پیوند از دست نرود. */
export function useQuery(name: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name) ?? '',
    empty,
  );
  const set = (next: string) => {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(name, next);
    else url.searchParams.delete(name);
    replace(url);
  };
  return [value, set];
}

export function useHash(): [string, (value: string) => void] {
  const value = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), empty);
  const set = (next: string) => {
    const url = new URL(window.location.href);
    url.hash = next;
    replace(url);
  };
  return [value, set];
}
