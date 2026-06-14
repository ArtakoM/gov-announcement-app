import { NavLink } from 'react-router';
import { useBookmarks } from '@/hooks/useBookmarks';
import { cx } from '@/utils/cx';
import { Logo } from '@/components/icons';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import { DisplaySettings } from '@/components/layout/display-settings';
import styles from './nav-bar.module.css';

export function NavBar() {
  const { count } = useBookmarks();

  return (
    <header className={styles.navbar}>
      <Flex align="center" justify="between" gap={4} className={styles.inner}>
        <NavLink to="/announcements" className={styles.brand}>
          <Logo className={styles.logo} />
          <Text as="span" variant="brand">
            Gov Announcements
          </Text>
        </NavLink>

        <Flex as="nav" align="center" gap={5} aria-label="Primary">
          <NavLink
            to="/announcements"
            className={({ isActive }) => cx(styles.link, isActive && styles.active)}
          >
            <Text as="span" variant="label">
              Feed
            </Text>
          </NavLink>
          <NavLink
            to="/bookmarks"
            className={({ isActive }) => cx(styles.link, isActive && styles.active)}
          >
            <Text as="span" variant="label">
              Bookmarks
            </Text>
            <Text as="span" variant="caption" className={styles.badge} aria-label={`${count} bookmarked`}>
              {count}
            </Text>
          </NavLink>
          <DisplaySettings />
        </Flex>
      </Flex>
    </header>
  );
}
