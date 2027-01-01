// Today's classes, with free gaps of an hour or more called out between them.

import { classesOn, freeGaps } from '../../lib/schedule'
import { dayOf, formatDuration, formatTime, minutesOf } from '../../lib/time'
import type { ClassSession } from '../../types/planner'

/**
 * Lists today's classes in time order.
 * A gap of at least an hour is shown as free time, so a long break is easy to spot.
 */
export function TodayClasses({ sessions, now }: { sessions: ClassSession[]; now: Date }) {
  const classes = classesOn(sessions, dayOf(now))
  const gaps = freeGaps(classes)
  const minute = minutesOf(now)

  return (
    <section aria-labelledby="today-heading">
      <h2 id="today-heading" className="section-title">
        Today, {now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </h2>
      {classes.length === 0 ? (
        <p className="muted">No classes today.</p>
      ) : (
        <ol className="day-list">
          {classes.flatMap((c) => {
            const gap = gaps.find((g) => g.end === c.start)
            const free = gap ? (
              <li key={`gap-${gap.start}`} className={`gap-item ${minute >= gap.end ? 'is-past' : ''}`}>
                <span className="day-time">{formatTime(gap.start)}</span>
                <span className="gap-text">
                  Free for {formatDuration(gap.end - gap.start)}
                  <span className="day-sub">a good window for reading or homework</span>
                </span>
              </li>
            ) : null
            const state = minute >= c.end ? 'past' : minute >= c.start ? 'now' : 'later'
            return [free,
              <li key={c.id} className={`day-item type-${c.type.toLowerCase()} is-${state}`}>
                <span className="day-time">
                  {formatTime(c.start)}
                  <span className="sr-only"> to {formatTime(c.end)}</span>
                </span>
                <span className="day-main">
                  <strong>{c.courseCode}</strong> {c.type}
                  <span className="day-sub">{c.venue}</span>
                </span>
                {state === 'now' && <span className="pill">Now</span>}
                {state === 'past' && <span className="sr-only">(finished)</span>}
              </li>,
            ].filter(Boolean)
          })}
        </ol>
      )}
    </section>
  )
}
