import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useBookmarks } from './useBookmarks';

const STORAGE_KEY = 'gov-announcements:bookmarks';

describe('useBookmarks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    const { result } = renderHook(() => useBookmarks());
    act(() => {
      [...result.current.bookmarkIds].forEach((id) => result.current.toggle(id));
    });
  });

  it('toggles an id on and off', () => {
    const { result } = renderHook(() => useBookmarks());

    expect(result.current.isBookmarked(1)).toBe(false);

    act(() => result.current.toggle(1));
    expect(result.current.isBookmarked(1)).toBe(true);
    expect(result.current.count).toBe(1);

    act(() => result.current.toggle(1));
    expect(result.current.isBookmarked(1)).toBe(false);
    expect(result.current.count).toBe(0);
  });

  it('persists bookmarks to localStorage', () => {
    const { result } = renderHook(() => useBookmarks());

    act(() => result.current.toggle(42));

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toContain(42);
  });

  it('shares state across separate hook instances', () => {
    const a = renderHook(() => useBookmarks());
    const b = renderHook(() => useBookmarks());

    act(() => a.result.current.toggle(7));

    expect(b.result.current.isBookmarked(7)).toBe(true);
  });
});
