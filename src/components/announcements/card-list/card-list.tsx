import type { Announcement } from '@/api/announcements/types';
import { AnnouncementCard } from '@/components/announcements/announcement-card';
import styles from './card-list.module.css';

export function CardList({ announcements }: { announcements: Announcement[] }) {
  return (
    <ul className={styles.list}>
      {announcements.map((announcement) => (
        <li key={announcement.id} className={styles.item}>
          <AnnouncementCard announcement={announcement} />
        </li>
      ))}
    </ul>
  );
}
