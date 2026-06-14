import { Link, useLocation } from 'react-router';
import type { Announcement } from '@/api/announcements/types';
import { BookmarkButton } from '@/components/ui/bookmark-button';
import { Flex } from '@/components/ui/flex';
import { Tag } from '@/components/ui/tag';
import { Text } from '@/components/ui/text';
import styles from './announcement-card.module.css';

export function AnnouncementCard({ announcement }: { announcement: Announcement }) {
  const location = useLocation();

  return (
    <article className={styles.card}>
      <Link
        to={`/announcements/${announcement.id}`}
        state={{ from: `${location.pathname}${location.search}` }}
        className={styles.link}
      >
        <Flex align="center" wrap gap={2} className={styles.meta}>
          <Text as="span" variant="meta" tone="muted">
            Notice #{announcement.id}
          </Text>
          <Tag>{announcement.category}</Tag>
          {announcement.isUrgent && <Tag variant="urgent">Urgent</Tag>}
        </Flex>
        <Text as="h2" variant="cardTitle" className={styles.title}>
          {announcement.title}
        </Text>
        <Text as="p" variant="body" tone="muted" className={styles.excerpt}>
          {announcement.body}
        </Text>
      </Link>
      <BookmarkButton id={announcement.id} className={styles.bookmark} />
    </article>
  );
}
