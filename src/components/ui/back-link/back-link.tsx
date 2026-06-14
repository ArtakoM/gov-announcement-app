import { Link } from 'react-router';
import { ArrowLeftIcon } from '@/components/icons';
import { Text } from '@/components/ui/text';
import styles from './back-link.module.css';

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className={styles.link}>
      <ArrowLeftIcon />
      <Text as="span" variant="label">
        {label}
      </Text>
    </Link>
  );
}
