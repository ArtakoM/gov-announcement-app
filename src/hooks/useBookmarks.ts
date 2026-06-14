import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'gov-announcements:bookmarks';

function readFromStorage(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is number => typeof id === 'number');
  } catch {
    return [];
  }
}

let bookmarks: number[] = readFromStorage();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(next: number[]): void {
  bookmarks = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    void 0;
  }
  emit();
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      bookmarks = readFromStorage();
      emit();
    }
  });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): number[] {
  return bookmarks;
}

export function toggleBookmark(id: number): void {
  persist(bookmarks.includes(id) ? bookmarks.filter((value) => value !== id) : [...bookmarks, id]);
}

export function useBookmarks() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const isBookmarked = useCallback((id: number) => ids.includes(id), [ids]);

  return {
    bookmarkIds: ids,
    count: ids.length,
    isBookmarked,
    toggle: toggleBookmark,
  };
}

export function useIsBookmarked(id: number): boolean {
  const getId = () => bookmarks.includes(id);
  return useSyncExternalStore(subscribe, getId, getId);
}
