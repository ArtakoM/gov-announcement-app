import { useId } from 'react';
import { cx } from '@/utils/cx';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import styles from './segmented.module.css';

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  const labelId = useId();

  return (
    <Flex direction="column" gap={2}>
      <Text as="span" variant="label" id={labelId}>
        {label}
      </Text>
      <div className={styles.group} role="group" aria-labelledby={labelId}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={cx(styles.option, value === option.value && styles.active)}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            <Text as="span" variant="label">
              {option.label}
            </Text>
          </button>
        ))}
      </div>
    </Flex>
  );
}
