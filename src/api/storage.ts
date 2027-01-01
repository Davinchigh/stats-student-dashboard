// Reads and writes the planner data in this browser. Nothing is sent to a server.

import { validate } from '../lib/validate'
import { EMPTY_DATA, type AppData } from '../types/planner'

const KEY = 'stats-dashboard:v1'

/**
 * Loads saved planner data from this browser.
 * If storage is empty, blocked, or unreadable, the app starts from a blank planner.
 */
export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY_DATA
    return validate(JSON.parse(raw)) ?? EMPTY_DATA
  } catch {
    return EMPTY_DATA
  }
}

/**
 * Saves planner data in this browser.
 * Returns false when storage is full or blocked, so the UI can warn the student.
 */
export function saveAppData(data: AppData): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
