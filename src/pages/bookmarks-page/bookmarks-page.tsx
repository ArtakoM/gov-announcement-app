import { useMemo } from 'react';
import { useAnnouncements } from '@/api/announcements';
import { useBookmarks } from '@/hooks/useBookmarks';
import { CardList } from '@/components/announcements/card-list';
import { EmptyState } from '@/components/feedback/empty-state';
import { ErrorState } from '@/components/feedback/error-state';
import { LoadingState } from '@/components/feedback/loading-state';
import { Text } from '@/components/ui/text';
import styles from './bookmarks-page.module.css';

export function BookmarksPage() {
  const { data, isLoading, isError, error, refetch } = useAnnouncements();
  const { bookmarkIds } = useBookmarks();

  const announcements = data ?? [];
  const bookmarked = useMemo(() => {
    const ids = new Set(bookmarkIds);
    return announcements.filter((announcement) => ids.has(announcement.id));
  }, [announcements, bookmarkIds]);

  return (
    <section>
      <Text as="h1" variant="title" className={styles.title}>
        Bookmarks
      </Text>

      {isLoading && <LoadingState label="Loading bookmarks…" />}

      {isError && <ErrorState message={error?.message ?? null} onRetry={refetch} />}

      {!isLoading && !isError && bookmarkIds.length === 0 && (
        <EmptyState
          title="No bookmarks yet"
          message="Bookmark announcements from the feed and they will appear here."
        />
      )}

      {!isLoading && !isError && bookmarkIds.length > 0 && bookmarked.length === 0 && (
        <EmptyState
          title="Bookmarks unavailable"
          message="Your bookmarked announcements could not be found in the current feed."
        />
      )}

      {!isLoading && !isError && bookmarked.length > 0 && <CardList announcements={bookmarked} />}
    </section>
  );
}
