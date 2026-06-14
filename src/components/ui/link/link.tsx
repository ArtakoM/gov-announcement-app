import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router';
import { Text } from '@/components/ui/text';
import styles from './link.module.css';

interface LinkProps {
  to: string;
  children: ReactNode;
}

export function Link({ to, children }: LinkProps) {
  return (
    <RouterLink to={to} className={styles.link}>
      <Text as="span" variant="label">
        {children}
      </Text>
    </RouterLink>
  );
}
