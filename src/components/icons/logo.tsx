import type { IconProps } from './icon-props';

export function Logo({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 9.5 12 4l9 5.5" />
        <line x1="5" y1="10.5" x2="5" y2="18" />
        <line x1="9.5" y1="10.5" x2="9.5" y2="18" />
        <line x1="14.5" y1="10.5" x2="14.5" y2="18" />
        <line x1="19" y1="10.5" x2="19" y2="18" />
        <line x1="3.5" y1="19.5" x2="20.5" y2="19.5" />
      </g>
    </svg>
  );
}
