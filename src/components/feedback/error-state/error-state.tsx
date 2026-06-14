import { StatusBlock } from '@/components/feedback/status-block';
import { Text } from '@/components/ui/text';
import styles from './error-state.module.css';

interface ErrorStateProps {
  message: string | null;
  onRetry: () => void;
  asHeading?: boolean;
}

export function ErrorState({ message, onRetry, asHeading }: ErrorStateProps) {
  return (
    <StatusBlock
      title="Something went wrong"
      detail={message ?? undefined}
      titleAsHeading={asHeading}
      isError
    >
      <button type="button" className={styles.retry} onClick={onRetry}>
        <Text as="span" variant="button">
          Retry
        </Text>
      </button>
    </StatusBlock>
  );
}
