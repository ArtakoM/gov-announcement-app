import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type Contrast = 'normal' | 'high';
export type FontScale = 'sm' | 'md' | 'lg';

export interface Preferences {
  theme: Theme;
  contrast: Contrast;
  fontScale: FontScale;
}

const STORAGE_KEY = 'gov-announcements:preferences';

const DEFAULTS: Preferences = { theme: 'system', contrast: 'normal', fontScale: 'md' };

function readStored(): Preferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<Preferences>;
    return {
      theme: parsed.theme ?? DEFAULTS.theme,
      contrast: parsed.contrast ?? DEFAULTS.contrast,
      fontScale: parsed.fontScale ?? DEFAULTS.fontScale,
    };
  } catch {
    return DEFAULTS;
  }
}

function applyToDocument(preferences: Preferences, resolvedTheme: 'light' | 'dark'): void {
  const element = document.documentElement;

  element.setAttribute('data-theme', resolvedTheme);

  if (preferences.contrast === 'high') element.setAttribute('data-contrast', 'high');
  else element.removeAttribute('data-contrast');

  if (preferences.fontScale === 'md') element.removeAttribute('data-font-scale');
  else element.setAttribute('data-font-scale', preferences.fontScale);
}

interface PreferencesContextValue {
  preferences: Preferences;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  setContrast: (contrast: Contrast) => void;
  setFontScale: (scale: FontScale) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function prefersDark(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(readStored);
  const [systemDark, setSystemDark] = useState<boolean>(prefersDark);

  const resolvedTheme: 'light' | 'dark' =
    preferences.theme === 'system' ? (systemDark ? 'dark' : 'light') : preferences.theme;

  useEffect(() => {
    applyToDocument(preferences, resolvedTheme);
  }, [preferences, resolvedTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      void 0;
    }
  }, [preferences]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      resolvedTheme,
      setTheme: (theme) => setPreferences((current) => ({ ...current, theme })),
      setContrast: (contrast) => setPreferences((current) => ({ ...current, contrast })),
      setFontScale: (fontScale) => setPreferences((current) => ({ ...current, fontScale })),
    }),
    [preferences, resolvedTheme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within a PreferencesProvider');
  return ctx;
}
