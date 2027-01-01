// Upload step: choose a file, preview what was read, then confirm.

import { useRef, useState } from 'react'
import { readRows } from '../../api/files'
import { importTimetable, type ImportResult } from '../../lib/importTimetable'
import type { ClassSession } from '../../types/planner'
import { ImportDropzone } from './ImportDropzone'
import { ImportPreview } from './ImportPreview'

/**
 * Upload step: choose a file, preview what was read (with any problems), then confirm.
 * Nothing replaces the current timetable until the student clicks "Use this timetable".
 */
export function ImportTimetable({
  hasExisting,
  onConfirm,
  onCancel,
}: {
  hasExisting: boolean
  onConfirm: (sessions: ClassSession[]) => void
  onCancel?: () => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState<ImportResult | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  /** Reads the chosen file, then parses the rows into a preview. */
  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setFileName(file.name)
    setError('')
    setResult(null)
    setBusy(true)
    try {
      const rows = await readRows(file)
      setResult(importTimetable(rows))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That file couldn\'t be read.')
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  return (
    <div className="import">
      <ImportDropzone input={input} busy={busy} onFile={handleFile} />

      <div aria-live="polite">
        {error && <p className="alert">{error}</p>}
        {result?.fatal && (
          <p className="alert">
            {fileName}: {result.fatal}
          </p>
        )}
      </div>

      {result && !result.fatal && (
        <ImportPreview
          fileName={fileName}
          result={result}
          hasExisting={hasExisting}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      )}
    </div>
  )
}
