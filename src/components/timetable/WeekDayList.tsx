// Phone week view: day tabs, then one day's classes as a list.

import { classesOn } from '../../lib/schedule'
import { formatTime } from '../../lib/time'
import { DAY_NAMES, DAY_SHORT, type ClassSession, type Day } from '../../types/planner'

/**
 * Shows one day at a time on a small screen.
 * The student picks a day from the tabs, then taps a class to edit it.
 */
export function WeekDayList({
  sessions,
  days,
  today,
  mobileDay,
  onSelectDay,
  onEdit,
}: {
  sessions: ClassSession[]
  days: Day[]
  today: Day
  mobileDay: Day
  onSelectDay: (day: Day) => void
  onEdit: (session: ClassSession) => void
}) {
  return (
    <div className="week-mobile">
      <div className="day-tabs" role="tablist" aria-label="Day">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={mobileDay === d}
            className={`day-tab ${d === today ? 'is-today' : ''}`}
            onClick={() => onSelectDay(d)}
          >
            {DAY_SHORT[d]}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-label={DAY_NAMES[mobileDay]}>
        {classesOn(sessions, mobileDay).length === 0 ? (
          <p className="muted">No classes on {DAY_NAMES[mobileDay]}.</p>
        ) : (
          <ol className="day-list">
            {classesOn(sessions, mobileDay).map((s) => (
              <li key={s.id} className={`day-item type-${s.type.toLowerCase()}`}>
                <span className="day-time">{formatTime(s.start)}</span>
                <button type="button" className="day-main as-button" onClick={() => onEdit(s)}>
                  <strong>{s.courseCode}</strong> {s.type}
                  <span className="day-sub">
                    Until {formatTime(s.end)}
                    {s.venue ? `, ${s.venue}` : ''}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
