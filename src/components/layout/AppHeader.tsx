// Top bar: the app name, timetable actions, and the theme button.

import { ThemeToggle } from '../theme/ThemeToggle'

/**
 * Shows the brand and, once a timetable exists, the actions for adding, uploading, exporting, and managing data.
 * The theme button stays visible even on the welcome screen.
 */
export function AppHeader({
  hasTimetable,
  onAddClass,
  onImport,
  onExportCalendar,
  onOpenData,
}: {
  hasTimetable: boolean
  onAddClass: () => void
  onImport: () => void
  onExportCalendar: () => void
  onOpenData: () => void
}) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        Class Planner
        <span className="brand-sub">for Statistics students</span>
      </div>
      {hasTimetable && (
        <nav className="topbar-actions" aria-label="Timetable">
          <button type="button" className="text-button" onClick={onAddClass}>
            Add class
          </button>
          <button type="button" className="text-button" onClick={onImport}>
            Upload new timetable
          </button>
          <button type="button" className="text-button" onClick={onExportCalendar}>
            Add to calendar
          </button>
          <button type="button" className="text-button" onClick={onOpenData}>
            Your data
          </button>
          <ThemeToggle />
        </nav>
      )}
      {!hasTimetable && <ThemeToggle />}
    </header>
  )
}
