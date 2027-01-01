// Desktop week grid: hour labels down the side, one column per day, a line for the current time.

import { classesOn } from '../../lib/schedule'
import { formatTime } from '../../lib/time'
import { DAY_NAMES, DAY_SHORT, type ClassSession, type Day } from '../../types/planner'

const HOUR_PX = 56

/**
 * Draws the full week as a time grid.
 * Clicking a class opens the edit form. The now line appears only on today, and only inside the visible hours.
 */
export function WeekGrid({
  sessions,
  days,
  today,
  hours,
  firstHour,
  minute,
  showNowLine,
  onEdit,
}: {
  sessions: ClassSession[]
  days: Day[]
  today: Day
  hours: number[]
  firstHour: number
  minute: number
  showNowLine: boolean
  onEdit: (session: ClassSession) => void
}) {
  const top = (m: number) => ((m - firstHour * 60) / 60) * HOUR_PX

  return (
    <div className="week-grid" style={{ gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0, 1fr))` }}>
      <div />
      {days.map((d) => (
        <div key={d} className={`week-day-head ${d === today ? 'is-today' : ''}`}>
          {DAY_SHORT[d]}
          {d === today && <span className="sr-only"> (today)</span>}
        </div>
      ))}

      <div className="week-hours" style={{ height: hours.length * HOUR_PX }}>
        {hours.map((h) => (
          <span key={h} style={{ top: top(h * 60) }}>
            {h}:00
          </span>
        ))}
      </div>

      {days.map((d) => (
        <div
          key={d}
          className={`week-col ${d === today ? 'is-today' : ''}`}
          style={{ height: hours.length * HOUR_PX, backgroundSize: `100% ${HOUR_PX}px` }}
        >
          {classesOn(sessions, d).map((s) => (
            <button
              type="button"
              key={s.id}
              className={`block type-${s.type.toLowerCase()} ${s.end - s.start <= 60 ? 'is-short' : ''}`}
              style={{ top: top(s.start), height: Math.max(top(s.end) - top(s.start) - 3, 22) }}
              onClick={() => onEdit(s)}
              aria-label={`${s.courseCode} ${s.type}, ${DAY_NAMES[s.day]} ${formatTime(s.start)} to ${formatTime(s.end)}${s.venue ? `, ${s.venue}` : ''}. Edit`}
            >
              <strong>{s.courseCode}</strong>
              <span>
                {formatTime(s.start)} to {formatTime(s.end)}
              </span>
              {s.venue && <span className="block-venue">{s.venue}</span>}
            </button>
          ))}
          {d === today && showNowLine && <div className="now-line" style={{ top: top(minute) }} aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}
