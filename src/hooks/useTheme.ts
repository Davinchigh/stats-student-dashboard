// Holds the theme choice and applies it to the page.

import { useEffect, useState } from 'react'
import { readTheme, saveTheme, type Theme } from '../api/theme'

const NEXT: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' }

/**
 * Reads the saved theme, writes changes, and sets `data-theme` on the page.
 * Cycling goes device, then light, then dark, then back to device.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') delete root.dataset.theme
    else root.dataset.theme = theme
    saveTheme(theme)
  }, [theme])

  const cycleTheme = () => setTheme(NEXT[theme])
  return { theme, cycleTheme }
}
