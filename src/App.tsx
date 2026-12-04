import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import HomePage from './components/HomePage'
import IntroFlash from './components/IntroFlash'
import SiteFooter from './components/SiteFooter'
import SiteNav from './components/SiteNav'
import WorkPage from './components/WorkPage'
import { waitForPageReady } from './components/pageReady'
import { usePath } from './components/router'
import styles from './App.module.css'

const SITE_URL = 'https://art.delta-numen.com'
const ROUTES = [
  { path: '/', title: 'Numen Art | Brand, Motion and Web Experiences - Delta Numen', Page: HomePage, footer: true },
  { path: '/work', title: 'Work | Numen Art', Page: WorkPage, footer: true },
  { path: '/about', title: 'About | Numen Art', Page: AboutPage, footer: true },
  { path: '/contact', title: 'Contact | Numen Art', Page: ContactPage, footer: false },
]
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
// The white stays at least this long, and longer while the page is still loading...
const INTRO_MIN_MS = 3000
// ...but never longer than this, so a slow connection still gets the site.
const INTRO_MAX_MS = 9000
const INTRO_LEAVE_MS = 700

function App() {
  const path = usePath()
  const route = ROUTES.find((candidate) => candidate.path === path) ?? ROUTES[0]
  const mainRef = useRef<HTMLElement>(null)
  const shownPath = useRef(route.path)
  const [playIntro] = useState(() => window.location.pathname === '/' && !window.matchMedia(REDUCED_MOTION_QUERY).matches)
  const [introPhase, setIntroPhase] = useState<'off' | 'holding' | 'leaving'>(playIntro ? 'holding' : 'off')

  // The hero's entrances stay still under the white until the attribute goes away.
  useLayoutEffect(() => {
    if (!playIntro) return
    const root = document.documentElement
    root.setAttribute('data-intro', '')
    return () => root.removeAttribute('data-intro')
  }, [playIntro])

  useEffect(() => {
    if (!playIntro) return
    let cancelled = false
    let leaveTimer = 0
    const minimum = new Promise<void>((resolve) => window.setTimeout(resolve, INTRO_MIN_MS))
    const ready = Promise.race([waitForPageReady(), new Promise<void>((resolve) => window.setTimeout(resolve, INTRO_MAX_MS))])
    Promise.all([minimum, ready]).then(() => {
      if (cancelled) return
      document.documentElement.removeAttribute('data-intro')
      setIntroPhase('leaving')
      leaveTimer = window.setTimeout(() => setIntroPhase('off'), INTRO_LEAVE_MS)
    })
    return () => {
      cancelled = true
      window.clearTimeout(leaveTimer)
    }
  }, [playIntro])

  useEffect(() => {
    document.title = route.title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${route.path}`)
  }, [route])

  // A page change made by script leaves focus on the old link; moving it to the new page lets keyboard and screen reader users start there.
  useEffect(() => {
    if (shownPath.current === route.path) return
    shownPath.current = route.path
    mainRef.current?.focus({ preventScroll: true })
  }, [route.path])

  return (
    <>
      <SiteNav />
      <main className={styles.main} ref={mainRef} tabIndex={-1}>
        <div className={styles.page} key={route.path}><route.Page /></div>
      </main>
      {route.footer && <SiteFooter />}
      {introPhase !== 'off' && <IntroFlash leaving={introPhase === 'leaving'} />}
    </>
  )
}

export default App
