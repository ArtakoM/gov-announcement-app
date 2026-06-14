import { Flex } from '@/components/ui/flex';
import { Link } from '@/components/ui/link';
import { Text } from '@/components/ui/text';
import styles from './not-found-page.module.css';

export function NotFoundPage() {
  return (
    <Flex as="section" direction="column" align="start" gap={3} className={styles.block}>
      <Text as="h1" variant="sectionTitle">
        Page not found
      </Text>
      <Text as="p" variant="meta" tone="muted">
        The page you are looking for does not exist.
      </Text>
      <Link to="/announcements">Go to the feed</Link>
    </Flex>
  );
}
