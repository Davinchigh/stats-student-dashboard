// Remembers whether the student wants the device theme, light, or dark.

/** The three theme choices the toggle cycles through. */
export type Theme = 'system' | 'light' | 'dark'

const KEY = 'class-planner-theme'

/**
 * Reads the saved theme.
 * Anything other than light or dark means "follow the device".
 */
export function readTheme(): Theme {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

/**
 * Writes the theme choice, or clears it when the student wants the device setting.
 * If storage is blocked, the choice still lasts for this visit.
 */
export function saveTheme(theme: Theme): void {
  try {
    if (theme === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, theme)
  } catch {
    /* storage blocked: the choice lasts for this visit */
  }
}
