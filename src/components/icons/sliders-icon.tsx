import type { IconProps } from './icon-props';

export function SlidersIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <line x1="4" y1="8" x2="20" y2="8" />
        <line x1="4" y1="16" x2="20" y2="16" />
        <circle cx="10" cy="8" r="2.4" fill="var(--bg)" />
        <circle cx="15" cy="16" r="2.4" fill="var(--bg)" />
      </g>
    </svg>
  );
}
