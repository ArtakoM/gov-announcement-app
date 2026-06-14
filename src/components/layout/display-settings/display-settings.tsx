import { useEffect, useId, useRef, useState } from 'react';
import { usePreferences, type FontScale, type Theme } from '@/context/PreferencesContext';
import { cx } from '@/utils/cx';
import { SlidersIcon } from '@/components/icons';
import { Flex } from '@/components/ui/flex';
import { Segmented } from '@/components/ui/segmented';
import { Text } from '@/components/ui/text';
import styles from './display-settings.module.css';

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

const FONT_OPTIONS: { value: FontScale; label: string }[] = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Default' },
  { value: 'lg', label: 'Large' },
];

export function DisplaySettings() {
  const { preferences, resolvedTheme, setTheme, setContrast, setFontScale } = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();
  const contrastLabelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const highContrast = preferences.contrast === 'high';

  return (
    <div className={styles.root} ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Display settings"
        title="Display settings"
        onClick={() => setOpen((prev) => !prev)}
      >
        <SlidersIcon />
      </button>

      {open && (
        <Flex
          direction="column"
          gap={4}
          id={panelId}
          className={styles.popover}
          role="dialog"
          aria-label="Display settings"
        >
          <Segmented label="Theme" value={preferences.theme} options={THEME_OPTIONS} onChange={setTheme} />
          {preferences.theme === 'system' && (
            <Text as="p" variant="meta" tone="muted" className={styles.hint}>
              Following your system ({resolvedTheme}).
            </Text>
          )}

          <Segmented
            label="Text size"
            value={preferences.fontScale}
            options={FONT_OPTIONS}
            onChange={setFontScale}
          />

          <Flex align="center" justify="between">
            <Text as="span" variant="label" id={contrastLabelId}>
              High contrast
            </Text>
            <button
              type="button"
              role="switch"
              aria-checked={highContrast}
              aria-labelledby={contrastLabelId}
              className={cx(styles.switch, highContrast && styles.switchOn)}
              onClick={() => setContrast(highContrast ? 'normal' : 'high')}
            >
              <span className={styles.thumb} aria-hidden="true" />
            </button>
          </Flex>
        </Flex>
      )}
    </div>
  );
}
