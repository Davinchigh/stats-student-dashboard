// Keeps planner data in React state and writes every change back to this browser.

import { useCallback, useEffect, useState } from 'react'
import { loadAppData, saveAppData } from '../api/storage'
import type { AppData } from '../types/planner'

/**
 * Loads the planner once, then saves after each change.
 * `update` applies a function to the current data. `replace` swaps the whole object, which restore and delete-all need.
 */
export function useAppData() {
  const [data, setData] = useState<AppData>(loadAppData)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    setSaveError(!saveAppData(data))
  }, [data])

  const update = useCallback((change: (current: AppData) => AppData) => setData((d) => change(d)), [])
  return { data, update, replace: setData, saveError }
}
