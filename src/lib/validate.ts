// Checks that saved planner data, or a restored backup, has the shape this app expects.

import type { AppData } from '../types/planner'

/**
 * Accepts saved data or an imported backup only if it has the expected shape.
 * Older backups may omit programmes, so a missing list is treated as empty.
 */
export function validate(value: unknown): AppData | null {
  if (!value || typeof value !== 'object') return null
  const v = value as Partial<AppData>
  if (v.version !== 1 || !Array.isArray(v.sessions) || !Array.isArray(v.tasks)) return null
  return { version: 1, sessions: v.sessions, tasks: v.tasks, programmes: Array.isArray(v.programmes) ? v.programmes : [] }
}
