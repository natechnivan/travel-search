import type { FiltersState } from './filters-context';

const KEY = 'filters:v1';                        // 1) single key for all filter state

export function loadFilters(): FiltersState | null {
  try {                                          // 2) localStorage can throw (privacy mode)
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw).state as FiltersState) : null;
  } catch {
    return null;                                 // 3) safest fallback → start fresh
  }
}

let t: number | undefined;                       // 4) throttle writes to avoid spam
export function saveFilters(state: FiltersState) {
  if (t) window.clearTimeout(t);
  t = window.setTimeout(() => {
    localStorage.setItem(KEY, JSON.stringify({ state }));
  }, 250);                                       // 5) batch writes every 250ms
}

export function clearFilters() {
  localStorage.removeItem(KEY);                  // 6) used by RESET action
}
