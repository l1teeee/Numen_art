import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import BiomorphicMark from './BiomorphicMark'
import RouteLink from './RouteLink'
import type { NavInk } from './navTone'
import { usePath } from './router'
import styles from './SiteNav.module.css'

const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
const COLLAPSE_AFTER_VIEWPORTS = 0.5
// Centre line of the pill: 18px top gap plus half of its 38px height.
const NAV_LINE_Y = 37
const TOP_RESET_PX = 40

export default function SiteNav() {
  const path = usePath()
  const [collapsed, setCollapsed] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const [toneColor, setToneColor] = useState<string | null>(null)
  const [ink, setInk] = useState<NavInk>('dark')

  useEffect(() => {
    function syncWithScroll() {
      const pastThreshold = window.scrollY > window.innerHeight * COLLAPSE_AFTER_VIEWPORTS
      setCollapsed(pastThreshold)
    }
    syncWithScroll()
    window.addEventListener('scroll', syncWithScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncWithScroll)
  }, [])

  // The pill takes the colour of whatever section passes under its centre line.
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const navHeader: HTMLElement = header
    let frame = 0

    function syncTone() {
      frame = 0
      let host: HTMLElement | null = null
      for (const element of document.elementsFromPoint(window.innerWidth / 2, NAV_LINE_Y)) {
        if (navHeader.contains(element)) continue
        host = element.closest<HTMLElement>('[data-nav-tone]')
        break
      }
      // White gaps between sections keep the last colour; only the top of the page returns the pill to white.
      if (host) {
        setToneColor(host.dataset.navTone ?? null)
        setInk(host.dataset.navInk === 'light' ? 'light' : 'dark')
      } else if (window.scrollY < TOP_RESET_PX) {
        setToneColor(null)
        setInk('dark')
      }
    }

    function scheduleSync() {
      if (!frame) frame = requestAnimationFrame(syncTone)
    }

    scheduleSync()
    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
    }
  }, [path])

  return (
    <header ref={headerRef} className={styles.header} data-collapsed={collapsed || undefined} data-ink={ink}>
      <nav className={styles.pill} aria-label="Main" style={toneColor ? ({ '--nav-tone': toneColor } as CSSProperties) : undefined}>
        <RouteLink className={styles.home} to="/" aria-label="Numen Art, home">
          <BiomorphicMark className={styles.mark} />
        </RouteLink>
        <ul className={styles.links}>
          {NAV_LINKS.map((link, index) => (
            <li key={link.label}>
              <RouteLink className={styles.link} to={link.to} aria-current={path === link.to ? 'page' : undefined}>{link.label}</RouteLink>
              {index < NAV_LINKS.length - 1 && <span className={styles.comma} aria-hidden="true">, </span>}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
