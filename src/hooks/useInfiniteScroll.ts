import { useEffect, useRef, useState, type RefObject } from 'react';

interface Options {
  pageSize?: number;
  resetKey?: unknown;
}

interface InfiniteScroll {
  count: number;
  hasMore: boolean;
  sentinelRef: RefObject<HTMLDivElement | null>;
}

export function useInfiniteScroll(total: number, options: Options = {}): InfiniteScroll {
  const { pageSize = 12, resetKey } = options;
  const [count, setCount] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCount(pageSize);
  }, [resetKey, pageSize]);

  const cappedCount = Math.min(count, total);
  const hasMore = cappedCount < total;

  useEffect(() => {
    if (!hasMore || typeof IntersectionObserver === 'undefined') return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCount((current) => current + pageSize);
        }
      },
      { rootMargin: '300px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, total, pageSize]);

  return { count: cappedCount, hasMore, sentinelRef };
}
