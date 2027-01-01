// The four planner dialogs: import, class, programme, and data backup.

import { useRef } from 'react'
import type { ClassSession, PlannerModal, Programme } from '../../types/planner'
import { ClassForm } from '../forms/ClassForm'
import { ProgrammeForm } from '../forms/ProgrammeForm'
import { ImportTimetable } from '../import/ImportTimetable'
import { Dialog } from './Dialog'

/**
 * Renders whichever planner dialog is open.
 * Each dialog stays mounted so the native dialog element can open and close cleanly.
 */
export function PlannerDialogs({
  modal,
  hasTimetable,
  onClose,
  onImport,
  onSaveClass,
  onDeleteClass,
  onSaveProgramme,
  onExportBackup,
  onRestoreBackup,
  onDeleteAll,
}: {
  modal: PlannerModal
  hasTimetable: boolean
  onClose: () => void
  onImport: (sessions: ClassSession[]) => void
  onSaveClass: (session: ClassSession) => void
  onDeleteClass: (id: string) => void
  onSaveProgramme: (programme: Programme) => void
  onExportBackup: () => void
  onRestoreBackup: (file: File | undefined) => void
  onDeleteAll: () => void
}) {
  const restoreInput = useRef<HTMLInputElement>(null)

  return (
    <>
      <Dialog open={modal?.kind === 'import'} title="Upload new timetable" onClose={onClose} wide>
        <ImportTimetable hasExisting={hasTimetable} onCancel={onClose} onConfirm={onImport} />
      </Dialog>

      <Dialog open={modal?.kind === 'class'} title={modal?.kind === 'class' && modal.session ? 'Edit class' : 'Add a class'} onClose={onClose}>
        <ClassForm
          session={modal?.kind === 'class' ? modal.session : undefined}
          onSave={onSaveClass}
          onCancel={onClose}
          onDelete={onDeleteClass}
        />
      </Dialog>

      <Dialog open={modal?.kind === 'programme'} title="Add a programme" onClose={onClose}>
        <ProgrammeForm onCancel={onClose} onSave={onSaveProgramme} />
      </Dialog>

      <Dialog open={modal?.kind === 'data'} title="Your data" onClose={onClose}>
        <p>
          Everything is stored in this browser only. Export a backup to move it to another phone or laptop, or to keep it safe
          if you clear your browser.
        </p>
        <div className="data-actions">
          <button type="button" className="button" onClick={onExportBackup}>
            Export backup
          </button>
          <button type="button" className="button secondary" onClick={() => restoreInput.current?.click()}>
            Restore a backup
          </button>
          <input
            ref={restoreInput}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            aria-label="Backup file"
            onChange={(e) => onRestoreBackup(e.target.files?.[0])}
          />
        </div>
        <hr />
        <button
          type="button"
          className="button danger"
          onClick={() => {
            if (window.confirm('Delete your timetable, assignments and programmes from this browser? This can\'t be undone.')) {
              onDeleteAll()
            }
          }}
        >
          Delete everything
        </button>
      </Dialog>
    </>
  )
}
