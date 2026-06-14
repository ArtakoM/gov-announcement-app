import type { ReactNode } from 'react';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import styles from './status-block.module.css';

interface StatusBlockProps {
  title: string;
  detail?: string;
  titleAsHeading?: boolean;
  isError?: boolean;
  children?: ReactNode;
}

export function StatusBlock({ title, detail, titleAsHeading, isError, children }: StatusBlockProps) {
  return (
    <Flex
      direction="column"
      align="start"
      gap={3}
      className={styles.block}
      role={isError ? 'alert' : undefined}
    >
      <Text as={titleAsHeading ? 'h1' : 'p'} variant="sectionTitle">
        {title}
      </Text>
      {detail && (
        <Text as="p" variant="meta" tone="muted" className={styles.detail}>
          {detail}
        </Text>
      )}
      {children}
    </Flex>
  );
}
