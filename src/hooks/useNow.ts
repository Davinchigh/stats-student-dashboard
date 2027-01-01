// A clock that updates on the minute, so countdowns and the "now" line stay current.

import { useEffect, useState } from 'react'

/**
 * Returns the current time and refreshes it once a minute, on the minute.
 * Waiting until the next minute keeps the first tick aligned with the clock on the wall.
 */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let interval: number | undefined
    const timeout = window.setTimeout(() => {
      setNow(new Date())
      interval = window.setInterval(() => setNow(new Date()), 60_000)
    }, 60_000 - (Date.now() % 60_000))
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [])
  return now
}
