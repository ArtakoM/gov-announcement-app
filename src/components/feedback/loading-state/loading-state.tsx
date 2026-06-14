import { Spinner } from '@/components/feedback/spinner';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import styles from './loading-state.module.css';

interface LoadingStateProps {
  label?: string;
  asHeading?: boolean;
}

export function LoadingState({ label = 'Loading…', asHeading }: LoadingStateProps) {
  return (
    <Flex align="center" gap={3} className={styles.block} role="status" aria-live="polite">
      <Spinner />
      <Text as={asHeading ? 'h1' : 'p'} variant="meta" tone="muted">
        {label}
      </Text>
    </Flex>
  );
}
