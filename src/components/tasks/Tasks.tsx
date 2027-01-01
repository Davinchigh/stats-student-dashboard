// Assignment list grouped into overdue, due this week, later, and finished work.

import { useState } from 'react'
import { groupTasks, type TaskGroup } from '../../lib/schedule'
import type { CourseOption, Task } from '../../types/planner'
import { TaskForm } from '../forms/TaskForm'
import { TaskItem } from './TaskItem'

const GROUP_ORDER: TaskGroup[] = ['Overdue', 'Due this week', 'Later']

/**
 * Shows tracked work in due-date groups, and lets the student add, tick off, or delete items.
 * Finished work stays hidden until asked for, so the open list stays short.
 */
export function Tasks({
  tasks,
  courses,
  now,
  onAdd,
  onToggle,
  onDelete,
}: {
  tasks: Task[]
  courses: CourseOption[]
  now: Date
  onAdd: (task: Task) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [adding, setAdding] = useState(false)
  const [showDone, setShowDone] = useState(false)
  const groups = groupTasks(tasks, now)
  const open = tasks.length - groups.Done.length

  return (
    <section aria-labelledby="tasks-heading" className="tasks">
      <div className="section-head">
        <h2 id="tasks-heading" className="section-title">
          Assignments and homework
          {open > 0 && <span className="count">{open} to do</span>}
        </h2>
        {!adding && (
          <button type="button" className="button" onClick={() => setAdding(true)}>
            Add work
          </button>
        )}
      </div>

      {adding && (
        <TaskForm
          courses={courses}
          now={now}
          onCancel={() => setAdding(false)}
          onSave={(t) => {
            onAdd(t)
            setAdding(false)
          }}
        />
      )}

      {tasks.length === 0 && !adding && (
        <p className="muted">Nothing tracked yet. Add an assignment, homework or upcoming quiz to see what's due.</p>
      )}

      {GROUP_ORDER.map((group) =>
        groups[group].length === 0 ? null : (
          <div key={group} className={`task-group group-${group === 'Overdue' ? 'overdue' : 'normal'}`}>
            <h3>{group}</h3>
            <ul>
              {groups[group].map((t) => (
                <TaskItem key={t.id} task={t} now={now} onToggle={onToggle} onDelete={onDelete} />
              ))}
            </ul>
          </div>
        ),
      )}

      {groups.Done.length > 0 && (
        <div className="task-group group-done">
          <button type="button" className="text-button" aria-expanded={showDone} onClick={() => setShowDone((v) => !v)}>
            {showDone ? 'Hide' : 'Show'} {groups.Done.length} finished
          </button>
          {showDone && (
            <ul>
              {groups.Done.map((t) => (
                <TaskItem key={t.id} task={t} now={now} onToggle={onToggle} onDelete={onDelete} />
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
