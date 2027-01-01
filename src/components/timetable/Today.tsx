// Left column of the dashboard: today's classes, then upcoming programmes.

import type { ClassSession, Programme } from '../../types/planner'
import { Programmes } from './Programmes'
import { TodayClasses } from './TodayClasses'

/** Today's classes and the programmes coming up, stacked in the left column. */
export function Today({
  sessions,
  programmes,
  now,
  onAddProgramme,
  onDeleteProgramme,
}: {
  sessions: ClassSession[]
  programmes: Programme[]
  now: Date
  onAddProgramme: () => void
  onDeleteProgramme: (id: string) => void
}) {
  return (
    <div className="today">
      <TodayClasses sessions={sessions} now={now} />
      <Programmes
        programmes={programmes}
        now={now}
        onAddProgramme={onAddProgramme}
        onDeleteProgramme={onDeleteProgramme}
      />
    </div>
  )
}
