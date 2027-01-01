// First screen: upload a timetable, try a sample, or add classes by hand.

import { ImportTimetable } from '../components/import/ImportTimetable'
import type { ClassSession } from '../types/planner'

/**
 * Shown when there is no timetable yet.
 * The student can upload a file, load the sample week, or open the add-class form.
 */
export function WelcomePage({
  onImport,
  onLoadSample,
  onAddClass,
}: {
  onImport: (sessions: ClassSession[]) => void
  onLoadSample: () => void
  onAddClass: () => void
}) {
  return (
    <main className="welcome">
      <h1>See your week at a glance.</h1>
      <p className="lead">
        Upload your timetable to see what class is next, where it is, and keep track of assignments and homework in one
        place.
      </p>
      <ImportTimetable hasExisting={false} onConfirm={(s) => onImport(s)} />
      <p className="welcome-alt">
        No file handy?{' '}
        <button type="button" className="text-button" onClick={onLoadSample}>
          Try a sample timetable
        </button>{' '}
        or{' '}
        <button type="button" className="text-button" onClick={onAddClass}>
          add classes by hand
        </button>
        .
      </p>
    </main>
  )
}
