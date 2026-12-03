import { useEffect, useState } from 'react'

const STUDIO_TIME_ZONE = 'America/El_Salvador'
const STUDIO_UTC_LABEL = 'GMT-6'
const MINUTE_MS = 60_000
const studioTimeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: STUDIO_TIME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

export default function StudioClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timeout: number
    function scheduleTick() {
      timeout = window.setTimeout(() => {
        setNow(new Date())
        scheduleTick()
      }, MINUTE_MS - (Date.now() % MINUTE_MS))
    }
    scheduleTick()
    return () => window.clearTimeout(timeout)
  }, [])

  return <time dateTime={now.toISOString()}>{studioTimeFormat.format(now)} {STUDIO_UTC_LABEL}</time>
}
