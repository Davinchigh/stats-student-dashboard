// File picker and drop target for a timetable spreadsheet.

import type { RefObject } from 'react'

/**
 * Lets the student choose or drop a timetable file.
 * The hidden file input is owned by the parent so a failed read can clear it.
 */
export function ImportDropzone({
  input,
  busy,
  onFile,
}: {
  input: RefObject<HTMLInputElement | null>
  busy: boolean
  onFile: (file: File | undefined) => void
}) {
  return (
    <div
      className="dropzone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        onFile(e.dataTransfer.files[0])
      }}
    >
      <p>
        <strong>Upload your timetable</strong> as an Excel (.xlsx) or CSV file. It needs a row for each class with the day,
        start and end time, and the course code.
      </p>
      <div className="dropzone-actions">
        <button type="button" className="button" onClick={() => input.current?.click()} disabled={busy}>
          {busy ? 'Reading…' : 'Choose file'}
        </button>
        <a className="text-button" href="/timetable-template.csv" download>
          Download the template
        </a>
      </div>
      <input
        ref={input}
        type="file"
        accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="sr-only"
        onChange={(e) => onFile(e.target.files?.[0])}
        aria-label="Timetable file"
      />
      <p className="hint">Or drop the file here. It stays on your device and is never uploaded to a server.</p>
    </div>
  )
}
