import { toggleBookmark, useIsBookmarked } from '@/hooks/useBookmarks';
import { cx } from '@/utils/cx';
import { BookmarkIcon } from '@/components/icons';
import styles from './bookmark-button.module.css';

interface BookmarkButtonProps {
  id: number;
  className?: string;
}

export function BookmarkButton({ id, className }: BookmarkButtonProps) {
  const bookmarked = useIsBookmarked(id);

  return (
    <button
      type="button"
      className={cx(styles.button, bookmarked && styles.active, className)}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      title={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleBookmark(id);
      }}
    >
      <BookmarkIcon filled={bookmarked} />
    </button>
  );
}
