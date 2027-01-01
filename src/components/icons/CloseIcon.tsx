// The small X used on dialogs, tasks, and programmes.

/**
 * Draws a close or delete mark.
 * Size is passed in because the dialog header uses a slightly larger icon than list rows.
 */
export function CloseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
