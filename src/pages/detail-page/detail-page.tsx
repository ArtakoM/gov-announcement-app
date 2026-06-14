import { useLocation, useParams } from 'react-router';
import { useAnnouncement } from '@/api/announcements';
import { NotFoundError } from '@/utils/apiHelpers';
import { readRouterOrigin } from '@/utils/readRouterOrigin';
import { BackLink } from '@/components/ui/back-link';
import { BookmarkButton } from '@/components/ui/bookmark-button';
import { Flex } from '@/components/ui/flex';
import { Tag } from '@/components/ui/tag';
import { Text } from '@/components/ui/text';
import { EmptyState } from '@/components/feedback/empty-state';
import { ErrorState } from '@/components/feedback/error-state';
import { LoadingState } from '@/components/feedback/loading-state';
import styles from './detail-page.module.css';

export function DetailPage() {
  const { id } = useParams();
  const location = useLocation();

  const idIsValid = id !== undefined && /^[1-9][0-9]*$/.test(id);
  const numericId = idIsValid ? Number(id) : undefined;

  const { data: announcement, isLoading, isError, error, refetch } = useAnnouncement(numericId);

  const backTo = readRouterOrigin(location.state) ?? '/announcements';
  const backLabel = backTo.startsWith('/bookmarks') ? 'Back to bookmarks' : 'Back to feed';

  if (!idIsValid || (isError && error instanceof NotFoundError)) {
    return (
      <section>
        <BackLink to={backTo} label={backLabel} />
        <EmptyState
          asHeading
          title="Announcement not found"
          message="This announcement does not exist or may have been removed."
        />
      </section>
    );
  }

  if (isError) {
    return (
      <section>
        <BackLink to={backTo} label={backLabel} />
        <ErrorState asHeading message={error?.message ?? null} onRetry={refetch} />
      </section>
    );
  }

  if (isLoading || !announcement) {
    return (
      <section>
        <BackLink to={backTo} label={backLabel} />
        <LoadingState asHeading label="Loading announcement…" />
      </section>
    );
  }

  return (
    <section>
      <BackLink to={backTo} label={backLabel} />
      <article className={styles.detail}>
        <Flex align="center" wrap gap={2} className={styles.meta}>
          <Tag>{announcement.category}</Tag>
          {announcement.isUrgent && <Tag variant="urgent">Urgent</Tag>}
          <BookmarkButton id={announcement.id} className={styles.bookmark} />
        </Flex>
        <Text as="h1" variant="title" className={styles.title}>
          {announcement.title}
        </Text>
        <Text as="p" variant="meta" tone="muted" className={styles.id}>
          Announcement #{announcement.id}
        </Text>
        <Text as="p" variant="body" className={styles.body}>
          {announcement.body}
        </Text>
      </article>
    </section>
  );
}
