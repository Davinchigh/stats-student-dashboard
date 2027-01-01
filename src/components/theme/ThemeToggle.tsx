// Button that cycles the page theme: device, light, then dark.

import { useTheme } from '../../hooks/useTheme'
import type { Theme } from '../../api/theme'

const LABEL: Record<Theme, string> = { system: 'Theme: follows your device', light: 'Theme: light', dark: 'Theme: dark' }

/** Cycles device, light and dark. The choice is kept in this browser. */
export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme()

  return (
    <button type="button" className="icon-button theme-toggle" onClick={cycleTheme} aria-label={`${LABEL[theme]}. Change theme`} title={LABEL[theme]}>
      {theme === 'light' ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      ) : theme === 'dark' ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      )}
    </button>
  )
}
