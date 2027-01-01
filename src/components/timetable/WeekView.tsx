// This week's timetable: a grid on wide screens, one day at a time on phones.

import { useState } from 'react'
import { dayOf, minutesOf } from '../../lib/time'
import type { ClassSession, Day } from '../../types/planner'
import { WeekDayList } from './WeekDayList'
import { WeekGrid } from './WeekGrid'

/**
 * Shows the week's classes.
 * Weekend columns appear only when a class falls on Saturday or Sunday. The hour range grows to fit early or late classes.
 */
export function WeekView({
  sessions,
  now,
  onEdit,
}: {
  sessions: ClassSession[]
  now: Date
  onEdit: (session: ClassSession) => void
}) {
  const today = dayOf(now)
  const weekendUsed = sessions.some((s) => s.day >= 5)
  const days: Day[] = weekendUsed ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4]
  const [mobileDay, setMobileDay] = useState<Day>(today <= days[days.length - 1] ? today : 0)

  const firstHour = Math.min(8, ...sessions.map((s) => Math.floor(s.start / 60)))
  const lastHour = Math.max(17, ...sessions.map((s) => Math.ceil(s.end / 60)))
  const hours = Array.from({ length: lastHour - firstHour }, (_, i) => firstHour + i)
  const minute = minutesOf(now)
  const showNowLine = minute >= firstHour * 60 && minute <= lastHour * 60

  return (
    <section aria-labelledby="week-heading" className="week">
      <h2 id="week-heading" className="section-title">
        This week
      </h2>

      {/* Desktop: full week grid */}
      <WeekGrid
        sessions={sessions}
        days={days}
        today={today}
        hours={hours}
        firstHour={firstHour}
        minute={minute}
        showNowLine={showNowLine}
        onEdit={onEdit}
      />

      {/* Phones: one day at a time */}
      <WeekDayList
        sessions={sessions}
        days={days}
        today={today}
        mobileDay={mobileDay}
        onSelectDay={setMobileDay}
        onEdit={onEdit}
      />
    </section>
  )
}
