import { StatusBlock } from '@/components/feedback/status-block';

interface EmptyStateProps {
  title: string;
  message: string;
  asHeading?: boolean;
}

export function EmptyState({ title, message, asHeading }: EmptyStateProps) {
  return <StatusBlock title={title} detail={message} titleAsHeading={asHeading} />;
}
