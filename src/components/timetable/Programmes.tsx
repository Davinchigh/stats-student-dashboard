// Upcoming seminars and department events for the next two weeks.

import { upcomingProgrammes } from '../../lib/schedule'
import { formatTime, isoDate, parseLocal } from '../../lib/time'
import type { Programme } from '../../types/planner'
import { CloseIcon } from '../icons/CloseIcon'

/**
 * Lists programmes from today through the next two weeks.
 * Finished events drop off once their end time has passed.
 */
export function Programmes({
  programmes,
  now,
  onAddProgramme,
  onDeleteProgramme,
}: {
  programmes: Programme[]
  now: Date
  onAddProgramme: () => void
  onDeleteProgramme: (id: string) => void
}) {
  const upcoming = upcomingProgrammes(programmes, now)
  const todayIso = isoDate(now)

  return (
    <section aria-labelledby="programmes-heading" className="programmes">
      <div className="section-head">
        <h2 id="programmes-heading" className="section-title">
          Programmes
        </h2>
        <button type="button" className="text-button" onClick={onAddProgramme}>
          Add programme
        </button>
      </div>
      {upcoming.length === 0 ? (
        <p className="muted">Seminars, departmental programmes and other one-off events in the next two weeks show here.</p>
      ) : (
        <ul className="programme-list">
          {upcoming.map((p) => (
            <li key={p.id} className="programme">
              <div>
                <strong>{p.title}</strong>
                <span className="day-sub">
                  {p.date === todayIso
                    ? 'Today'
                    : parseLocal(p.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
                  , {formatTime(p.start)} to {formatTime(p.end)}
                  {p.venue ? `, ${p.venue}` : ''}
                </span>
              </div>
              <button
                type="button"
                className="icon-button subtle"
                onClick={() => onDeleteProgramme(p.id)}
                aria-label={`Delete ${p.title}`}
              >
                <CloseIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
