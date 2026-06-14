import type { ElementType, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './text.module.css';

type TextVariant =
  | 'title'
  | 'cardTitle'
  | 'sectionTitle'
  | 'body'
  | 'brand'
  | 'label'
  | 'meta'
  | 'button'
  | 'caption';

type TextTone = 'muted' | 'accent';

interface TextProps {
  as?: ElementType;
  variant?: TextVariant;
  tone?: TextTone;
  className?: string;
  id?: string;
  htmlFor?: string;
  role?: string;
  'aria-live'?: 'polite' | 'assertive' | 'off';
  'aria-label'?: string;
  children: ReactNode;
}

export function Text({
  as: Component = 'span',
  variant = 'meta',
  tone,
  className,
  children,
  ...rest
}: TextProps) {
  return (
    <Component className={cx(styles[variant], tone && styles[tone], className)} {...rest}>
      {children}
    </Component>
  );
}
