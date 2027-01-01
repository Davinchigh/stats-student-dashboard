// Form for adding a one-off programme, seminar, or department event.

import { useState, type FormEvent } from 'react'
import { newId } from '../../lib/id'
import { isoDate, parseTime } from '../../lib/time'
import type { Programme } from '../../types/planner'

/** A one-off programme or event on a specific date. */
export function ProgrammeForm({ onSave, onCancel }: { onSave: (p: Programme) => void; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(isoDate(new Date()))
  const [start, setStart] = useState('10:00')
  const [end, setEnd] = useState('12:00')
  const [venue, setVenue] = useState('')
  const [error, setError] = useState('')

  /** Checks the times, then hands a complete programme back to the caller. */
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const s = parseTime(start)
    const en = parseTime(end)
    if (s === null || en === null || en <= s) {
      setError('The end time needs to be after the start time.')
      return
    }
    onSave({ id: newId(), title: title.trim(), date, start: s, end: en, venue: venue.trim() })
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <label className="field field-wide">
        What is it?
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Department of Statistics seminar" required autoFocus />
      </label>
      <label className="field">
        Date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </label>
      <label className="field">
        Venue <span className="optional">optional</span>
        <input value={venue} onChange={(e) => setVenue(e.target.value)} />
      </label>
      <label className="field">
        Starts
        <input type="time" value={start} onChange={(e) => setStart(e.target.value)} required />
      </label>
      <label className="field">
        Ends
        <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} required />
      </label>
      {error && (
        <p className="alert field-wide" role="alert">
          {error}
        </p>
      )}
      <div className="form-actions field-wide">
        <button type="button" className="button secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button">
          Add programme
        </button>
      </div>
    </form>
  )
}
