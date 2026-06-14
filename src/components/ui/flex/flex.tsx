import type { ElementType, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './flex.module.css';

type Gap = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
type Align = 'start' | 'center' | 'end' | 'baseline' | 'stretch';
type Justify = 'start' | 'center' | 'end' | 'between';

interface FlexProps {
  as?: ElementType;
  direction?: 'row' | 'column';
  align?: Align;
  justify?: Justify;
  gap?: Gap;
  wrap?: boolean;
  className?: string;
  id?: string;
  role?: string;
  'aria-label'?: string;
  'aria-live'?: 'polite' | 'assertive' | 'off';
  children: ReactNode;
}

const ALIGN: Record<Align, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
  baseline: styles.alignBaseline,
  stretch: styles.alignStretch,
};

const JUSTIFY: Record<Justify, string> = {
  start: styles.justifyStart,
  center: styles.justifyCenter,
  end: styles.justifyEnd,
  between: styles.justifyBetween,
};

export function Flex({
  as: Component = 'div',
  direction = 'row',
  align,
  justify,
  gap,
  wrap,
  className,
  children,
  ...rest
}: FlexProps) {
  return (
    <Component
      className={cx(
        styles.flex,
        styles[direction],
        align && ALIGN[align],
        justify && JUSTIFY[justify],
        gap && styles[`gap${gap}`],
        wrap && styles.wrap,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
