import type { ReactNode } from 'react';
import { cx } from '@/utils/cx';
import { Text } from '@/components/ui/text';
import styles from './tag.module.css';

type TagVariant = 'regular' | 'urgent';

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
}

export function Tag({ children, variant = 'regular' }: TagProps) {
  return (
    <Text as="span" variant="caption" className={cx(styles.tag, variant === 'urgent' && styles.urgent)}>
      {children}
    </Text>
  );
}
