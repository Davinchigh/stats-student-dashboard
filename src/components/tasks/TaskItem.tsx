// One assignment or homework row, with a done checkbox and a delete button.

import { formatDue, parseLocal } from '../../lib/time'
import type { Task } from '../../types/planner'
import { CloseIcon } from '../icons/CloseIcon'

/** One assignment or homework row, with a done checkbox and a delete button. */
export function TaskItem({
  task,
  now,
  onToggle,
  onDelete,
}: {
  task: Task
  now: Date
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}) {
  const due = parseLocal(task.due)
  const checkboxId = `task-${task.id}`
  return (
    <li className={`task ${task.done ? 'is-done' : ''}`}>
      <input id={checkboxId} type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
      <label htmlFor={checkboxId} className="task-main">
        <span className="task-title">{task.title}</span>
        <span className="task-meta">
          {[task.course, task.kind].filter(Boolean).join(', ')}
          {task.notes && <span className="task-notes">{task.notes}</span>}
        </span>
      </label>
      <span className="task-due">{formatDue(due, now)}</span>
      <button type="button" className="icon-button subtle" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
        <CloseIcon />
      </button>
    </li>
  )
}
