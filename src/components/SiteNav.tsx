import { useEffect, useState } from 'react'
import BiomorphicMark from './BiomorphicMark'
import RouteLink from './RouteLink'
import { usePath } from './router'
import styles from './SiteNav.module.css'

const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
const COLLAPSE_AFTER_VIEWPORTS = 0.5

export default function SiteNav() {
  const path = usePath()
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    function syncWithScroll() {
      const pastThreshold = window.scrollY > window.innerHeight * COLLAPSE_AFTER_VIEWPORTS
      setCollapsed(pastThreshold)
    }
    syncWithScroll()
    window.addEventListener('scroll', syncWithScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncWithScroll)
  }, [])

  return (
    <header className={styles.header} data-collapsed={collapsed || undefined}>
      <nav className={styles.pill} aria-label="Main">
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
