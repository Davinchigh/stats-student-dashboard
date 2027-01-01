// Main screen once a timetable exists: week numbers, next class, today, tasks, and the week grid.

import { NextUp } from '../components/timetable/NextUp'
import { Tasks } from '../components/tasks/Tasks'
import { Today } from '../components/timetable/Today'
import { WeekStats } from '../components/timetable/WeekStats'
import { WeekView } from '../components/timetable/WeekView'
import { courseList } from '../lib/schedule'
import type { AppData, ClassSession, Task } from '../types/planner'

/**
 * The week dashboard.
 * Layout matches the original columns: stats on top, today on the left, tasks on the right, timetable below.
 */
export function DashboardPage({
  data,
  now,
  onAddProgramme,
  onDeleteProgramme,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onEditClass,
}: {
  data: AppData
  now: Date
  onAddProgramme: () => void
  onDeleteProgramme: (id: string) => void
  onAddTask: (task: Task) => void
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
  onEditClass: (session: ClassSession) => void
}) {
  return (
    <main className="dashboard">
      <div className="col-full">
        <WeekStats sessions={data.sessions} tasks={data.tasks} now={now} />
      </div>
      <div className="col-left">
        <NextUp sessions={data.sessions} now={now} />
        <Today
          sessions={data.sessions}
          programmes={data.programmes}
          now={now}
          onAddProgramme={onAddProgramme}
          onDeleteProgramme={onDeleteProgramme}
        />
      </div>
      <div className="col-right">
        <Tasks
          tasks={data.tasks}
          courses={courseList(data.sessions)}
          now={now}
          onAdd={onAddTask}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      </div>
      <div className="col-full">
        <WeekView sessions={data.sessions} now={now} onEdit={onEditClass} />
      </div>
    </main>
  )
}
