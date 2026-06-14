import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useInfiniteScroll } from './useInfiniteScroll';

describe('useInfiniteScroll', () => {
  it('caps the initial window at the page size and flags more to load', () => {
    const { result } = renderHook(() => useInfiniteScroll(30, { pageSize: 12 }));
    expect(result.current.count).toBe(12);
    expect(result.current.hasMore).toBe(true);
  });

  it('shows everything when the total fits in one page', () => {
    const { result } = renderHook(() => useInfiniteScroll(5, { pageSize: 12 }));
    expect(result.current.count).toBe(5);
    expect(result.current.hasMore).toBe(false);
  });

  it('never reports a count greater than the total', () => {
    const { result, rerender } = renderHook(
      ({ total }) => useInfiniteScroll(total, { pageSize: 12 }),
      { initialProps: { total: 30 } },
    );
    expect(result.current.count).toBe(12);

    rerender({ total: 4 });
    expect(result.current.count).toBe(4);
    expect(result.current.hasMore).toBe(false);
  });
});
