// Accessible modal shell used by import, class, programme, and data dialogs.

import { useEffect, useRef, type ReactNode } from 'react'
import { CloseIcon } from '../icons/CloseIcon'

/**
 * Accessible modal built on the native dialog element (focus trap and Esc come for free).
 * Clicking the backdrop closes it. Children render only while it is open, so forms reset next time.
 */
export function Dialog({
  open,
  title,
  onClose,
  children,
  wide = false,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`dialog ${wide ? 'dialog-wide' : ''}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-body">
        <header className="dialog-header">
          <h2 id="dialog-title">{title}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <CloseIcon size={20} />
          </button>
        </header>
        {open && children}
      </div>
    </dialog>
  )
}
