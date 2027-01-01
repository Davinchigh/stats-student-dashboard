// Preview of classes read from a file, including skipped rows and clashes.

import { findClashes, type ImportResult } from '../../lib/importTimetable'
import { formatTime } from '../../lib/time'
import { DAY_SHORT, type ClassSession } from '../../types/planner'

/**
 * Shows what was read from the file, with skipped rows and overlapping classes.
 * Nothing replaces the current timetable until the student confirms.
 */
export function ImportPreview({
  fileName,
  result,
  hasExisting,
  onConfirm,
  onCancel,
}: {
  fileName: string
  result: ImportResult
  hasExisting: boolean
  onConfirm: (sessions: ClassSession[]) => void
  onCancel?: () => void
}) {
  const clashes = findClashes(result.sessions)

  return (
    <div className="preview">
      <p>
        Found <strong>{result.sessions.length}</strong> class{result.sessions.length === 1 ? '' : 'es'} in {fileName}.
        {hasExisting && ' Using it will replace your current timetable.'}
      </p>

      {result.problems.length > 0 && (
        <div className="alert">
          <p>
            {result.problems.length} row{result.problems.length === 1 ? ' was' : 's were'} skipped. Fix{' '}
            {result.problems.length === 1 ? 'it' : 'them'} in your file and upload again, or continue without{' '}
            {result.problems.length === 1 ? 'it' : 'them'}:
          </p>
          <ul>
            {result.problems.slice(0, 8).map((p) => (
              <li key={p.row}>
                Row {p.row}: {p.message}
              </li>
            ))}
            {result.problems.length > 8 && <li>and {result.problems.length - 8} more</li>}
          </ul>
        </div>
      )}

      {clashes.length > 0 && (
        <div className="notice">
          <p>These classes overlap:</p>
          <ul>
            {clashes.map(([a, b]) => (
              <li key={a.id + b.id}>
                {DAY_SHORT[a.day]}: {a.courseCode} ({formatTime(a.start)} to {formatTime(a.end)}) and {b.courseCode} (
                {formatTime(b.start)} to {formatTime(b.end)})
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.sessions.length > 0 && (
        <div className="table-scroll">
          <table className="preview-table">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Time</th>
                <th scope="col">Course</th>
                <th scope="col">Type</th>
                <th scope="col">Venue</th>
              </tr>
            </thead>
            <tbody>
              {result.sessions.map((s) => (
                <tr key={s.id}>
                  <td>{DAY_SHORT[s.day]}</td>
                  <td>
                    {formatTime(s.start)} to {formatTime(s.end)}
                  </td>
                  <td>
                    {s.courseCode}
                    {s.courseTitle && <span className="muted"> {s.courseTitle}</span>}
                  </td>
                  <td>{s.type}</td>
                  <td>{s.venue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button
          type="button"
          className="button"
          disabled={result.sessions.length === 0}
          onClick={() => onConfirm(result.sessions)}
        >
          Use this timetable
        </button>
      </div>
    </div>
  )
}
