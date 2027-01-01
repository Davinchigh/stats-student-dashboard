// Form for adding an assignment, homework, quiz, or other piece of work.

import { useState, type FormEvent } from 'react'
import { newId } from '../../lib/id'
import { isoDate } from '../../lib/time'
import { TASK_KINDS, type CourseOption, type Task, type TaskKind } from '../../types/planner'

/**
 * Collects a new task.
 * The due date defaults to a week from now, which is the usual window students plan around.
 */
export function TaskForm({
  courses,
  now,
  onSave,
  onCancel,
}: {
  courses: CourseOption[]
  now: Date
  onSave: (task: Task) => void
  onCancel: () => void
}) {
  const nextWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7)
  const [title, setTitle] = useState('')
  const [course, setCourse] = useState(courses[0]?.code ?? '')
  const [kind, setKind] = useState<TaskKind>('Assignment')
  const [date, setDate] = useState(isoDate(nextWeek))
  const [time, setTime] = useState('23:59')
  const [notes, setNotes] = useState('')

  /** Builds a new unfinished task and hands it to the caller. */
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave({
      id: newId(),
      title: title.trim(),
      course: course.trim(),
      kind,
      due: `${date}T${time || '23:59'}`,
      notes: notes.trim(),
      done: false,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <label className="field field-wide">
        What is it?
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Problem set 3, questions 1 to 10" required autoFocus />
      </label>
      <label className="field">
        Course
        <input value={course} onChange={(e) => setCourse(e.target.value)} list="course-options" placeholder="STAT 221" />
        <datalist id="course-options">
          {courses.map((c) => (
            <option key={c.code} value={c.code}>
              {c.title}
            </option>
          ))}
        </datalist>
      </label>
      <label className="field">
        Type
        <select value={kind} onChange={(e) => setKind(e.target.value as TaskKind)}>
          {TASK_KINDS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Due date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </label>
      <label className="field">
        Time
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </label>
      <label className="field field-wide">
        Notes <span className="optional">optional</span>
        <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Submit on Sakai, group of 4" />
      </label>
      <div className="form-actions field-wide">
        <button type="button" className="button secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button">
          Save
        </button>
      </div>
    </form>
  )
}
