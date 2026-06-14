import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { useAnnouncements } from '@/api/announcements';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { filterAnnouncements } from '@/utils/filterAnnouncements';
import { CATEGORY_OPTIONS, parseCategoryFilter } from '@/utils/parseCategoryFilter';
import { cx } from '@/utils/cx';
import { Flex } from '@/components/ui/flex';
import { SearchInput } from '@/components/ui/search-input';
import { Text } from '@/components/ui/text';
import { CardList } from '@/components/announcements/card-list';
import { EmptyState } from '@/components/feedback/empty-state';
import { ErrorState } from '@/components/feedback/error-state';
import { LoadingState } from '@/components/feedback/loading-state';
import { Spinner } from '@/components/feedback/spinner';
import styles from './feed-page.module.css';

export function FeedPage() {
  const { data, isLoading, isError, error, refetch } = useAnnouncements();
  const [searchParams, setSearchParams] = useSearchParams();

  const announcements = data ?? [];
  const query = searchParams.get('q') ?? '';
  const category = parseCategoryFilter(searchParams.get('category'));

  const visible = useMemo(
    () => filterAnnouncements(announcements, query, category),
    [announcements, query, category],
  );

  const { count, hasMore, sentinelRef } = useInfiniteScroll(visible.length, {
    resetKey: `${query}|${category}`,
  });
  const shown = visible.slice(0, count);

  function updateParam(key: string, value: string, defaultValue: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true },
    );
  }

  return (
    <section>
      <Text as="h1" variant="title" className={styles.title}>
        Announcements
      </Text>

      <Flex direction="column" gap={4} className={styles.filters}>
        <SearchInput
          id="feed-search"
          label="Search announcements by title"
          placeholder="Search by title…"
          value={query}
          onChange={(value) => updateParam('q', value, '')}
        />
        <Flex wrap gap={2} role="group" aria-label="Filter by category">
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={cx(styles.chip, category === option && styles.chipActive)}
              aria-pressed={category === option}
              onClick={() => updateParam('category', option, 'All')}
            >
              <Text as="span" variant="label">
                {option}
              </Text>
            </button>
          ))}
        </Flex>
      </Flex>

      {isLoading && <LoadingState label="Loading announcements…" />}

      {isError && <ErrorState message={error?.message ?? null} onRetry={refetch} />}

      {!isLoading && !isError && (
        <>
          <Text
            as="p"
            variant="meta"
            tone="muted"
            className={styles.resultsCount}
            role="status"
            aria-live="polite"
          >
            {visible.length} result{visible.length === 1 ? '' : 's'}
          </Text>

          {visible.length === 0 ? (
            <EmptyState
              title="No announcements found"
              message={
                announcements.length === 0
                  ? 'There are no announcements to display.'
                  : 'Try a different search term or category.'
              }
            />
          ) : (
            <>
              <CardList announcements={shown} />
              {hasMore && (
                <div ref={sentinelRef} className={styles.sentinel} role="status" aria-live="polite">
                  <Spinner />
                  <Text as="span" variant="meta" tone="muted">
                    Loading more
                  </Text>
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
