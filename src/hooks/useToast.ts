// A short status message after save, import, export, or delete.

import { useCallback, useState } from 'react'

/**
 * Shows a message for four seconds, then clears it.
 * The dashboard uses this so the student gets a quiet confirmation without a dialog.
 */
export function useToast() {
  const [message, setMessage] = useState('')

  const flash = useCallback((text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 4000)
  }, [])

  return { message, flash }
}
