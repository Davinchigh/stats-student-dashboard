// App shell: loads planner data, chooses welcome or dashboard, and opens the right dialog.

import { useState } from 'react'
import { downloadFile } from './api/download'
import { AppHeader } from './components/layout/AppHeader'
import { SaveErrorBanner } from './components/layout/SaveErrorBanner'
import { Toast } from './components/layout/Toast'
import { PlannerDialogs } from './components/dialog/PlannerDialogs'
import { useAppData } from './hooks/useAppData'
import { useNow } from './hooks/useNow'
import { useToast } from './hooks/useToast'
import { buildIcs } from './lib/ics'
import { validate } from './lib/validate'
import { sampleTimetable, sampleWork } from './data/sample'
import { DashboardPage } from './pages/DashboardPage'
import { WelcomePage } from './pages/WelcomePage'
import { EMPTY_DATA, type ClassSession, type PlannerModal, type Programme, type Task } from './types/planner'

/** Wires storage, the clock, pages, and dialogs. Pages stay free of save and download details. */
export default function App() {
  const { data, update, replace, saveError } = useAppData()
  const now = useNow()
  const { message, flash } = useToast()
  const [modal, setModal] = useState<PlannerModal>(null)

  /** Closes whichever dialog is open. */
  const close = () => setModal(null)

  /** Replaces the timetable, used after an upload or a first import. */
  const setSessions = (sessions: ClassSession[]) => update((d) => ({ ...d, sessions }))

  /** Saves a new or edited class, then closes the form. */
  const saveClass = (session: ClassSession) => {
    update((d) => {
      const exists = d.sessions.some((s) => s.id === session.id)
      return { ...d, sessions: exists ? d.sessions.map((s) => (s.id === session.id ? session : s)) : [...d.sessions, session] }
    })
    close()
    flash(`Saved ${session.courseCode}.`)
  }

  /** Loads the sample timetable, and sample work only when those lists are still empty. */
  const loadSample = () => {
    const work = sampleWork(new Date())
    update((d) => ({ ...d, sessions: sampleTimetable(), tasks: d.tasks.length ? d.tasks : work.tasks, programmes: d.programmes.length ? d.programmes : work.programmes }))
  }

  /** Downloads the timetable as a calendar file the student can open in Google, Outlook, or Apple Calendar. */
  const exportCalendar = () => {
    downloadFile('class-timetable.ics', new Blob([buildIcs(data.sessions, new Date())], { type: 'text/calendar' }))
    flash('Calendar file downloaded. Open it to add your classes to Google, Outlook or Apple Calendar.')
  }

  /** Downloads a JSON backup of everything stored in this browser. */
  const exportBackup = () => {
    downloadFile(
      `class-planner-backup-${new Date().toISOString().slice(0, 10)}.json`,
      new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
    )
  }

  /** Restores a backup if the file has the expected shape. */
  const restoreBackup = async (file: File | undefined) => {
    if (!file) return
    try {
      const restored = validate(JSON.parse(await file.text()))
      if (!restored) throw new Error()
      replace(restored)
      close()
      flash('Backup restored.')
    } catch {
      flash('That file isn\'t a backup from this app.')
    }
  }

  const hasTimetable = data.sessions.length > 0

  return (
    <div className="app">
      <AppHeader
        hasTimetable={hasTimetable}
        onAddClass={() => setModal({ kind: 'class' })}
        onImport={() => setModal({ kind: 'import' })}
        onExportCalendar={exportCalendar}
        onOpenData={() => setModal({ kind: 'data' })}
      />

      {saveError && <SaveErrorBanner />}

      {!hasTimetable ? (
        <WelcomePage
          onImport={(s) => setSessions(s)}
          onLoadSample={loadSample}
          onAddClass={() => setModal({ kind: 'class' })}
        />
      ) : (
        <DashboardPage
          data={data}
          now={now}
          onAddProgramme={() => setModal({ kind: 'programme' })}
          onDeleteProgramme={(id) => update((d) => ({ ...d, programmes: d.programmes.filter((p) => p.id !== id) }))}
          onAddTask={(t: Task) => {
            update((d) => ({ ...d, tasks: [...d.tasks, t] }))
            flash(`Added ${t.title}.`)
          }}
          onToggleTask={(id) => update((d) => ({ ...d, tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }))}
          onDeleteTask={(id) => update((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }))}
          onEditClass={(session) => setModal({ kind: 'class', session })}
        />
      )}

      <Toast message={message} />

      <PlannerDialogs
        modal={modal}
        hasTimetable={hasTimetable}
        onClose={close}
        onImport={(s) => {
          setSessions(s)
          close()
          flash(`Timetable updated with ${s.length} classes.`)
        }}
        onSaveClass={saveClass}
        onDeleteClass={(id) => {
          update((d) => ({ ...d, sessions: d.sessions.filter((s) => s.id !== id) }))
          close()
          flash('Class deleted.')
        }}
        onSaveProgramme={(p: Programme) => {
          update((d) => ({ ...d, programmes: [...d.programmes, p] }))
          close()
          flash(`Added ${p.title}.`)
        }}
        onExportBackup={exportBackup}
        onRestoreBackup={restoreBackup}
        onDeleteAll={() => {
          replace(EMPTY_DATA)
          close()
        }}
      />
    </div>
  )
}
