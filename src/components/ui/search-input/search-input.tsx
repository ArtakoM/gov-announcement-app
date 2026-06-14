import { SearchIcon } from '@/components/icons';
import { Flex } from '@/components/ui/flex';
import { Text } from '@/components/ui/text';
import styles from './search-input.module.css';

interface SearchInputProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export function SearchInput({ id, label, value, placeholder, onChange }: SearchInputProps) {
  return (
    <Flex align="center" gap={2} className={styles.control}>
      <Text as="label" variant="label" htmlFor={id} className={styles.srOnly}>
        {label}
      </Text>
      <SearchIcon className={styles.icon} />
      <input
        id={id}
        type="search"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
    </Flex>
  );
}
