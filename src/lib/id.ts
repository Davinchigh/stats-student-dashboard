// Makes a unique id for a class, task, or programme.

/**
 * Returns a new id.
 * Prefers the browser's UUID helper, and falls back to a random string when that is missing.
 */
export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
